import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TOOLS_CONFIG, TOOLS_MAP } from '@/config/tools.config';
import { ToolLayout } from '@/components/shared/ToolLayout';

// Dedicated Tool Components
import { GenericToolWorkspace } from '@/components/tools/GenericToolWorkspace';
import { TuyaCanvas } from '@/components/tools/TuyaCanvas';
import { KeyboardTester } from '@/components/tools/KeyboardTester';
import { FaviconGenerator } from '@/components/tools/FaviconGenerator';
import { ScientificCalculator } from '@/components/tools/ScientificCalculator';
import { SubnetCalculator } from '@/components/tools/SubnetCalculator';
import { DiffViewer } from '@/components/tools/DiffViewer';
import { UnitConverterMatrix } from '@/components/tools/UnitConverterMatrix';
import { ReferenceTableView } from '@/components/tools/ReferenceTableView';
import { NetworkDiagnosticTool } from '@/components/tools/NetworkDiagnosticTool';

import { UNIT_CATEGORIES } from '@/lib/engines/unit-engine';
import { REFERENCE_DATASETS } from '@/lib/engines/reference-data';

interface PageProps {
  params: Promise<{ tool: string }>;
}

// Generate static params for all 162+ tools at build time
export async function generateStaticParams() {
  return TOOLS_CONFIG.map((tool) => ({
    tool: tool.id,
  }));
}

// Dynamic SEO Metadata
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { tool: toolId } = await params;
  const tool = TOOLS_MAP.get(toolId);
  if (!tool) return {};

  return {
    title: `${tool.name} - 在线工具 | DevTools`,
    description: tool.description,
    keywords: tool.keywords,
    openGraph: {
      title: `${tool.name} - DevTools 在线工具`,
      description: tool.description,
    },
  };
}

export default async function ToolPage({ params }: PageProps) {
  const { tool: toolId } = await params;
  const tool = TOOLS_MAP.get(toolId);

  if (!tool) {
    notFound();
  }

  // Choose the optimal specialized UI component
  const renderToolComponent = () => {
    if (tool.id === 'tuya') {
      return <TuyaCanvas />;
    }
    if (tool.id === 'keyboardtest') {
      return <KeyboardTester />;
    }
    if (tool.id === 'favicon') {
      return <FaviconGenerator />;
    }
    if (tool.id === 'calculator' || tool.id === 'nianlvli') {
      return <ScientificCalculator />;
    }
    if (tool.id === 'subnetmask') {
      return <SubnetCalculator />;
    }
    if (tool.id === 'textdiff') {
      return <DiffViewer />;
    }
    if (UNIT_CATEGORIES[tool.id]) {
      return <UnitConverterMatrix categoryId={tool.id} />;
    }
    if (REFERENCE_DATASETS[tool.id] || tool.category === 'reference') {
      return <ReferenceTableView toolId={tool.id} />;
    }
    if (
      ['ip', 'whois', 'websocket', 'checkweixin', 'chameta', 'checkkeyword', 'gzip', 'webstatus', 'caiji', 'checkurl'].includes(
        tool.id
      )
    ) {
      return <NetworkDiagnosticTool toolId={tool.id} />;
    }

    // Default code / JSON / crypto / text workspace
    return <GenericToolWorkspace tool={tool} />;
  };

  return <ToolLayout tool={tool}>{renderToolComponent()}</ToolLayout>;
}
