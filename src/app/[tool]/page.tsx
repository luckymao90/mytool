import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TOOLS_CONFIG, TOOLS_MAP } from '@/config/tools.config';
import { ToolLayout } from '@/components/shared/ToolLayout';

// Dedicated Specialized Tool Components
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
import { WhoisTool } from '@/components/tools/WhoisTool';
import { WechatCheckTool } from '@/components/tools/WechatCheckTool';
import { ArticleScraperTool } from '@/components/tools/ArticleScraperTool';
import { RegexTester } from '@/components/tools/RegexTester';
import { QrBarcodeGenerator } from '@/components/tools/QrBarcodeGenerator';
import { ImageBase64Tool } from '@/components/tools/ImageBase64Tool';
import { PxRemConverter } from '@/components/tools/PxRemConverter';
import { ShortcutGenerator } from '@/components/tools/ShortcutGenerator';
import { MetaTagGenerator } from '@/components/tools/MetaTagGenerator';
import { ColorPaletteTool } from '@/components/tools/ColorPaletteTool';
import { InterestCalculator } from '@/components/tools/InterestCalculator';
import { HtmlTableBuilder } from '@/components/tools/HtmlTableBuilder';
import { RunJsPlayground } from '@/components/tools/RunJsPlayground';
import { RichTextEditor } from '@/components/tools/RichTextEditor';
import { WorldTimeClock } from '@/components/tools/WorldTimeClock';
import { BrowserInfoDetector } from '@/components/tools/BrowserInfoDetector';
import { XPathTester } from '@/components/tools/XPathTester';
import { SpecialTextEffects } from '@/components/tools/SpecialTextEffects';
import { RandomGenerator } from '@/components/tools/RandomGenerator';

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
    switch (tool.id) {
      case 'tuya':
        return <TuyaCanvas />;
      case 'keyboardtest':
        return <KeyboardTester />;
      case 'favicon':
        return <FaviconGenerator />;
      case 'calculator':
        return <ScientificCalculator />;
      case 'nianlvli':
        return <InterestCalculator />;
      case 'subnetmask':
        return <SubnetCalculator />;
      case 'textdiff':
        return <DiffViewer />;
      case 'regex':
      case 'regexcode':
        return <RegexTester />;
      case 'barcode':
        return <QrBarcodeGenerator />;
      case 'img2base64':
        return <ImageBase64Tool />;
      case 'px2rem':
        return <PxRemConverter />;
      case 'shortcut':
        return <ShortcutGenerator />;
      case 'createmeta':
        return <MetaTagGenerator />;
      case 'tiaoseban':
        return <ColorPaletteTool />;
      case 'htmltable':
      case 'htmlfromcsv':
        return <HtmlTableBuilder />;
      case 'runjs':
        return <RunJsPlayground />;
      case 'editor':
        return <RichTextEditor />;
      case 'shizhong':
      case 'worldtime':
        return <WorldTimeClock />;
      case 'browserinfo':
        return <BrowserInfoDetector />;
      case 'xpath':
        return <XPathTester />;
      case 'wenzitexiao':
      case 'huoxingwen':
        return <SpecialTextEffects />;
      case 'random':
        return <RandomGenerator />;
      case 'whois':
        return <WhoisTool />;
      case 'checkweixin':
        return <WechatCheckTool />;
      case 'caiji':
        return <ArticleScraperTool />;
    }

    if (UNIT_CATEGORIES[tool.id]) {
      return <UnitConverterMatrix categoryId={tool.id} />;
    }
    if (REFERENCE_DATASETS[tool.id] || tool.category === 'reference') {
      return <ReferenceTableView toolId={tool.id} />;
    }
    if (
      [
        'ip',
        'websocket',
        'chameta',
        'checkkeyword',
        'gzip',
        'webstatus',
        'checkurl',
        'chaicp',
      ].includes(tool.id)
    ) {
      return <NetworkDiagnosticTool toolId={tool.id} />;
    }

    // Default code / JSON / crypto / text workspace
    return <GenericToolWorkspace tool={tool} />;
  };

  return <ToolLayout tool={tool}>{renderToolComponent()}</ToolLayout>;
}
