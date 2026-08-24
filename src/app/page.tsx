'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Search, Star, Sparkles, ArrowRight, Wrench, Zap,
  Braces, Code2, ShieldCheck, FileText, Globe, SearchCheck,
  Calculator, BookOpenCheck
} from 'lucide-react';
import { CATEGORIES } from '@/config/categories.config';
import { TOOLS_CONFIG, TOOLS_MAP, ToolMetadata } from '@/config/tools.config';
import { useAppStore } from '@/store/useStore';

const CATEGORY_ICON_MAP: Record<string, any> = {
  json: Braces,
  format: Code2,
  crypto: ShieldCheck,
  text: FileText,
  network: Globe,
  webmaster: SearchCheck,
  calc: Calculator,
  reference: BookOpenCheck,
};

export default function HomePage() {
  const { setCmdKOpen, favorites, history, toggleFavorite, isFavorite } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  // Filter tools
  const filteredTools = useMemo(() => {
    let list = TOOLS_CONFIG;
    if (activeCategory !== 'all') {
      list = list.filter((t) => t.category === activeCategory);
    }
    if (!searchQuery.trim()) return list;

    const q = searchQuery.toLowerCase().trim();
    return list.filter((t) => {
      return (
        t.name.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="flex flex-col gap-12 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-10 border-b border-border/40 bg-gradient-to-b from-muted/30 via-background to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center gap-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 animate-in fade-in slide-in-from-bottom-3 duration-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>全新 2.0 现代重构版 · 收录 162+ 款实用工具</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground max-w-3xl leading-[1.15]">
            极简、现代、高效的 <br />
            <span className="bg-gradient-to-r from-primary via-indigo-500 to-purple-600 bg-clip-text text-transparent">
              开发者全能工具箱
            </span>
          </h1>

          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
            告别传统老旧界面与多余网络延迟。95% 工具纯浏览器本地实时计算，0 延迟、完全免费、数据绝不上云。
          </p>

          {/* Quick Search Input */}
          <div className="w-full max-w-xl relative mt-2">
            <div
              onClick={() => setCmdKOpen(true)}
              className="w-full flex items-center justify-between px-5 py-3.5 text-sm bg-card hover:bg-muted/40 border border-border/80 rounded-2xl cursor-pointer shadow-lg hover:shadow-xl hover:border-primary/50 transition-all group"
            >
              <div className="flex items-center gap-3 text-muted-foreground">
                <Search className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                <span className="text-foreground/80">搜索 160+ 款工具 (支持拼音首字母/英文)...</span>
              </div>
              <kbd className="inline-flex h-6 items-center gap-1 rounded-md bg-muted px-2.5 font-mono text-xs font-semibold text-muted-foreground border border-border">
                <span>⌘</span>K
              </kbd>
            </div>

            {/* Popular Hot Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs">
              <span className="text-muted-foreground font-medium mr-1">常用推荐：</span>
              {[
                { name: 'JSON 格式化', path: '/json' },
                { name: 'JSON 转 Go', path: '/json2go' },
                { name: 'MD5 加密', path: '/md5' },
                { name: 'Base64', path: '/base64' },
                { name: '文本 Diff', path: '/textdiff' },
                { name: '正则测试', path: '/regex' },
                { name: '时间戳转换', path: '/unixtime' },
                { name: 'Favicon 制作', path: '/favicon' },
              ].map((pill) => (
                <Link
                  key={pill.path}
                  href={pill.path}
                  className="px-2.5 py-1 rounded-lg bg-card border border-border/60 hover:border-primary/40 hover:text-primary transition-colors text-foreground/80 font-medium"
                >
                  {pill.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col gap-10">
        {/* User Starred Favorites Section (if any) */}
        {favorites.length > 0 && (
          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 fill-amber-500 text-amber-500" />
                <h2 className="text-lg font-bold text-foreground">我的收藏工具</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {favorites.map((favId) => {
                const tool = TOOLS_MAP.get(favId);
                if (!tool) return null;
                const IconComponent = CATEGORY_ICON_MAP[tool.category] || Wrench;
                return (
                  <Link
                    key={tool.id}
                    href={tool.path}
                    className="group p-4 rounded-2xl bg-card border border-border/70 hover:border-primary/50 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2.5">
                        <div className="p-2 rounded-xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <span className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
                          {tool.name}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleFavorite(tool.id);
                        }}
                        className="text-amber-500 hover:scale-110 transition-transform p-1"
                      >
                        <Star className="w-4 h-4 fill-amber-500" />
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
                      {tool.description}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Category Tabs Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-border/40 no-scrollbar">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 ${
              activeCategory === 'all'
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
          >
            全部工具 ({TOOLS_CONFIG.length})
          </button>
          {CATEGORIES.map((cat) => {
            const count = TOOLS_CONFIG.filter((t) => t.category === cat.id).length;
            const Icon = CATEGORY_ICON_MAP[cat.id] || Wrench;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                  activeCategory === cat.id
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.name}</span>
                <span className="text-[11px] opacity-70">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Bento Grid Tool Cards */}
        {activeCategory === 'all' && !searchQuery ? (
          /* Grouped by Category */
          <div className="flex flex-col gap-12">
            {CATEGORIES.map((cat) => {
              const toolsInCat = TOOLS_CONFIG.filter((t) => t.category === cat.id);
              const Icon = CATEGORY_ICON_MAP[cat.id] || Wrench;
              return (
                <section key={cat.id} className="flex flex-col gap-4">
                  <div className="flex items-center justify-between pb-2 border-b border-border/40">
                    <div className="flex items-center gap-2.5">
                      <div className={`p-2 rounded-xl bg-primary/10 ${cat.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-lg font-bold text-foreground">{cat.name}</h2>
                        <span className="text-xs text-muted-foreground">{cat.description}</span>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-muted-foreground">{toolsInCat.length} 款工具</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {toolsInCat.map((tool) => {
                      const isFav = isFavorite(tool.id);
                      return (
                        <Link
                          key={tool.id}
                          href={tool.path}
                          className="group p-4 rounded-2xl bg-card border border-border/70 hover:border-primary/50 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <span className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
                                {tool.name}
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  toggleFavorite(tool.id);
                                }}
                                className="text-muted-foreground hover:text-amber-500 transition-colors p-1"
                              >
                                <Star className={`w-4 h-4 ${isFav ? 'fill-amber-500 text-amber-500' : ''}`} />
                              </button>
                            </div>
                            <p className="text-xs text-muted-foreground line-clamp-2">
                              {tool.description}
                            </p>
                          </div>

                          <div className="flex items-center justify-between pt-3 border-t border-border/30 mt-3 text-[11px] text-muted-foreground">
                            <span className="font-mono">{tool.path}</span>
                            <span className="flex items-center gap-1 text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                              <span>进入</span>
                              <ArrowRight className="w-3 h-3" />
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          /* Filtered List Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredTools.map((tool) => {
              const isFav = isFavorite(tool.id);
              const Icon = CATEGORY_ICON_MAP[tool.category] || Wrench;
              return (
                <Link
                  key={tool.id}
                  href={tool.path}
                  className="group p-4 rounded-2xl bg-card border border-border/70 hover:border-primary/50 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-primary" />
                        <span className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
                          {tool.name}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleFavorite(tool.id);
                        }}
                        className="text-muted-foreground hover:text-amber-500 transition-colors p-1"
                      >
                        <Star className={`w-4 h-4 ${isFav ? 'fill-amber-500 text-amber-500' : ''}`} />
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {tool.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-border/30 mt-3 text-[11px] text-muted-foreground">
                    <span className="font-mono">{tool.path}</span>
                    <span className="flex items-center gap-1 text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      <span>进入</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
