'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { Star, Home, ChevronRight, Share2, Sparkles, BookOpen, Info } from 'lucide-react';
import { ToolMetadata } from '@/config/tools.config';
import { CATEGORIES } from '@/config/categories.config';
import { useAppStore } from '@/store/useStore';
import { CopyButton } from './CopyButton';

interface ToolLayoutProps {
  tool: ToolMetadata;
  children: React.ReactNode;
  docContent?: React.ReactNode;
}

export function ToolLayout({ tool, children, docContent }: ToolLayoutProps) {
  const { toggleFavorite, isFavorite, addHistory } = useAppStore();
  const isFav = isFavorite(tool.id);
  const category = CATEGORIES.find((c) => c.id === tool.category);

  // Record visited tool to history
  useEffect(() => {
    addHistory({
      id: tool.id,
      name: tool.name,
      path: tool.path,
    });
  }, [tool.id, tool.name, tool.path, addHistory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full flex-1 flex flex-col gap-6">
      {/* Breadcrumb & Header */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-foreground flex items-center gap-1 transition-colors">
            <Home className="w-3.5 h-3.5" />
            <span>首页</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/50" />
          <span>{category?.name || '开发者工具'}</span>
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/50" />
          <span className="text-foreground font-medium">{tool.name}</span>
        </div>

        {/* Title row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/40">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                {tool.name}
              </h1>
              {category && (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                  {category.name}
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-0.5">
              {tool.description}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
            <button
              type="button"
              onClick={() => toggleFavorite(tool.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all ${
                isFav
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400'
                  : 'bg-card border-border hover:bg-muted text-foreground/80'
              }`}
            >
              <Star className={`w-4 h-4 ${isFav ? 'fill-amber-500 text-amber-500' : ''}`} />
              <span>{isFav ? '已收藏' : '收藏'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Tool Content */}
      <div className="w-full">{children}</div>

      {/* Tool Documentation / Intro Card */}
      <div className="mt-6 p-6 rounded-2xl bg-card border border-border/60 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-2 text-foreground font-semibold text-base">
          <BookOpen className="w-4 h-4 text-primary" />
          <h2>关于 {tool.name}</h2>
        </div>

        {docContent ? (
          docContent
        ) : (
          <div className="text-xs sm:text-sm text-muted-foreground space-y-2 leading-relaxed">
            <p>{tool.description}</p>
            <div className="pt-3 border-t border-border/40 flex flex-wrap gap-1.5 items-center">
              <span className="text-xs font-medium text-foreground/80 mr-1">相关标签：</span>
              {tool.keywords.map((kw, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 rounded-md bg-muted text-[11px] text-muted-foreground border border-border/40"
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
