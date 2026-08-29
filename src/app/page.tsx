'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import {
  Search, Star, Sparkles, ArrowRight, Wrench, Zap,
  Braces, Code2, ShieldCheck, FileText, Globe, SearchCheck,
  Calculator, BookOpenCheck, LayoutGrid, ListFilter, History,
  Flame, X, CornerDownLeft, Hash, Layers, Check
} from 'lucide-react';
import { CATEGORIES } from '@/config/categories.config';
import { VISIBLE_TOOLS, TOOLS_MAP, ToolMetadata } from '@/config/tools.config';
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
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'compact'>('grid');
  const [selectedLetter, setSelectedLetter] = useState<string>('all');

  // Hot recommended tool IDs
  const hotToolIds = [
    'json', 'json2go', 'json2java', 'formatsql', 'formathtml', 'md5',
    'base64', 'aesencrypt', 'uuid', 'password', 'textdiff', 'pinyin',
    'jianfan', 'unixtime', 'hexconvert', 'favicon', 'subnetmask',
    'calculator', 'runjs', 'regex', 'barcode', 'pagecode', 'linuxcmd'
  ];

  // Alphabetical Index list
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  // Filter tools logic
  const filteredTools = useMemo(() => {
    let list = VISIBLE_TOOLS;

    // 1. Category Filter
    if (selectedCategory === 'favorites') {
      list = list.filter((t) => favorites.includes(t.id));
    } else if (selectedCategory === 'history') {
      const histIds = history.map((h) => h.id);
      list = list.filter((t) => histIds.includes(t.id));
    } else if (selectedCategory === 'hot') {
      list = list.filter((t) => hotToolIds.includes(t.id));
    } else if (selectedCategory !== 'all') {
      list = list.filter((t) => t.category === selectedCategory);
    }

    // 2. A-Z Letter Filter
    if (selectedLetter !== 'all') {
      list = list.filter((t) => t.id.toUpperCase().startsWith(selectedLetter));
    }

    // 3. Search Query Filter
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
  }, [selectedCategory, selectedLetter, searchQuery, favorites, history]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full flex-1 flex flex-col gap-6">
      {/* Top Search & Controls Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 rounded-2xl bg-card border border-border/80 shadow-sm">
        {/* Instant Search Box */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`即时查找 ${VISIBLE_TOOLS.length} 款工具 (拼音首字母/英文/中文/功能，例如: json, md5, diff)...`}
            className="w-full pl-10 pr-20 py-2.5 rounded-xl bg-muted/40 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-all"
          />
          {searchQuery ? (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-2.5 p-1 text-muted-foreground hover:text-foreground rounded-md"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => setCmdKOpen(true)}
              className="absolute right-2.5 top-2 px-2 py-1 text-[11px] font-mono rounded bg-muted border border-border text-muted-foreground hover:text-foreground hidden sm:flex items-center gap-1"
            >
              <span>⌘K</span>
            </button>
          )}
        </div>

        {/* View Mode & Count */}
        <div className="flex items-center justify-between md:justify-end gap-3">
          <span className="text-xs text-muted-foreground font-mono">
            共匹配 <b className="text-primary font-bold">{filteredTools.length}</b> 款
          </span>

          <div className="flex items-center rounded-xl bg-muted p-1 gap-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                viewMode === 'grid'
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              title="卡片网格视图"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">网格</span>
            </button>
            <button
              onClick={() => setViewMode('compact')}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                viewMode === 'compact'
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              title="高密度紧凑列表视图 (单屏浏览更多)"
            >
              <ListFilter className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">紧凑列表</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Workspace Layout: Left Sidebar + Right Tools Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sticky Sidebar (快速分类直达) */}
        <aside className="lg:col-span-3 flex flex-col gap-2 p-3 rounded-2xl bg-card border border-border/80 shadow-sm sticky top-20 z-10">
          <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground flex items-center justify-between">
            <span>导航与分类直达</span>
            <Sparkles className="w-3 h-3 text-primary" />
          </div>

          <div className="flex flex-col gap-1">
            {/* All Tools */}
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedLetter('all');
              }}
              className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === 'all'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-foreground/80 hover:bg-muted hover:text-foreground'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Layers className="w-4 h-4" />
                <span>全部工具库</span>
              </div>
              <span className="text-[11px] font-mono opacity-80">{VISIBLE_TOOLS.length}</span>
            </button>

            {/* Hot Tools */}
            <button
              onClick={() => {
                setSelectedCategory('hot');
                setSelectedLetter('all');
              }}
              className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                selectedCategory === 'hot'
                  ? 'bg-primary text-primary-foreground shadow-sm font-semibold'
                  : 'text-foreground/80 hover:bg-muted hover:text-foreground'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Flame className="w-4 h-4 text-orange-500" />
                <span>热门常用推荐</span>
              </div>
              <span className="text-[11px] font-mono opacity-80">{hotToolIds.length}</span>
            </button>

            {/* My Favorites */}
            <button
              onClick={() => {
                setSelectedCategory('favorites');
                setSelectedLetter('all');
              }}
              className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                selectedCategory === 'favorites'
                  ? 'bg-primary text-primary-foreground shadow-sm font-semibold'
                  : 'text-foreground/80 hover:bg-muted hover:text-foreground'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span>我的收藏</span>
              </div>
              <span className="text-[11px] font-mono opacity-80">{favorites.length}</span>
            </button>

            {/* History */}
            {history.length > 0 && (
              <button
                onClick={() => {
                  setSelectedCategory('history');
                  setSelectedLetter('all');
                }}
                className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  selectedCategory === 'history'
                    ? 'bg-primary text-primary-foreground shadow-sm font-semibold'
                    : 'text-foreground/80 hover:bg-muted hover:text-foreground'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <History className="w-4 h-4 text-cyan-500" />
                  <span>最近使用</span>
                </div>
                <span className="text-[11px] font-mono opacity-80">{history.length}</span>
              </button>
            )}

            <div className="h-[1px] bg-border/60 my-1" />

            {/* 8 Specific Categories */}
            {CATEGORIES.map((cat) => {
              const count = VISIBLE_TOOLS.filter((t) => t.category === cat.id).length;
              const Icon = CATEGORY_ICON_MAP[cat.id] || Wrench;
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setSelectedLetter('all');
                  }}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                    isSelected
                      ? 'bg-primary text-primary-foreground shadow-sm font-semibold'
                      : 'text-foreground/80 hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-primary-foreground' : cat.color}`} />
                    <span className="truncate">{cat.name}</span>
                  </div>
                  <span className="text-[11px] font-mono opacity-80 shrink-0">{count}</span>
                </button>
              );
            })}
          </div>

          {/* Quick Alphabet Index strip */}
          <div className="pt-2 border-t border-border/40 mt-1">
            <span className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1.5 px-1">
              字母 A-Z 首字母直达
            </span>
            <div className="flex flex-wrap gap-1">
              <button
                onClick={() => setSelectedLetter('all')}
                className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold transition-colors ${
                  selectedLetter === 'all'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground bg-muted/40'
                }`}
              >
                All
              </button>
              {alphabet.map((letter) => {
                const hasTools = VISIBLE_TOOLS.some((t) => t.id.toUpperCase().startsWith(letter));
                if (!hasTools) return null;
                return (
                  <button
                    key={letter}
                    onClick={() => setSelectedLetter(letter)}
                    className={`w-5 h-5 rounded text-[10px] font-mono font-bold flex items-center justify-center transition-colors ${
                      selectedLetter === letter
                        ? 'bg-primary text-primary-foreground shadow-xs'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    {letter}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right Main Content (工具展示列表) */}
        <main className="lg:col-span-9 flex flex-col gap-4">
          {/* Active Category Header info */}
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-foreground">
                {selectedCategory === 'all'
                  ? '全部工具'
                  : selectedCategory === 'hot'
                  ? '热门常用推荐'
                  : selectedCategory === 'favorites'
                  ? '我的收藏工具'
                  : selectedCategory === 'history'
                  ? '最近使用历史'
                  : CATEGORIES.find((c) => c.id === selectedCategory)?.name || '工具列表'}
              </h2>
              {selectedLetter !== 'all' && (
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-primary/10 text-primary border border-primary/20">
                  以 &apos;{selectedLetter}&apos; 开头
                </span>
              )}
            </div>

            {selectedCategory !== 'all' && (
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedLetter('all');
                  setSearchQuery('');
                }}
                className="text-xs text-primary hover:underline font-medium"
              >
                查看全部 {VISIBLE_TOOLS.length} 款
              </button>
            )}
          </div>

          {/* Empty State */}
          {filteredTools.length === 0 && (
            <div className="p-12 rounded-2xl bg-card border border-border shadow-sm flex flex-col items-center justify-center text-center gap-3">
              <div className="p-3 rounded-full bg-muted text-muted-foreground">
                <Search className="w-6 h-6" />
              </div>
              <span className="font-semibold text-sm text-foreground">未找到符合条件的工具</span>
              <span className="text-xs text-muted-foreground max-w-sm">
                请尝试更换关键词，或点击左侧 “全部工具库” 重新筛选。
              </span>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setSelectedLetter('all');
                }}
                className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 mt-2"
              >
                重置所有筛选
              </button>
            </div>
          )}

          {/* 1. Grid View (卡片网格模式) */}
          {viewMode === 'grid' && filteredTools.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredTools.map((tool) => {
                const isFav = isFavorite(tool.id);
                const IconComponent = CATEGORY_ICON_MAP[tool.category] || Wrench;
                return (
                  <Link
                    key={tool.id}
                    href={tool.path}
                    className="group p-4 rounded-2xl bg-card border border-border/70 hover:border-primary/50 shadow-xs hover:shadow-md transition-all duration-150 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="p-2 rounded-xl bg-primary/10 text-primary group-hover:scale-105 transition-transform shrink-0">
                            <IconComponent className="w-4 h-4" />
                          </div>
                          <span className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors truncate">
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
                          className="p-1 text-muted-foreground hover:text-amber-500 transition-colors shrink-0"
                          title={isFav ? '取消收藏' : '收藏'}
                        >
                          <Star className={`w-4 h-4 ${isFav ? 'fill-amber-500 text-amber-500' : ''}`} />
                        </button>
                      </div>

                      <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                        {tool.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-border/30 mt-3 text-[11px] text-muted-foreground">
                      <span className="font-mono text-[10px] text-muted-foreground/70">{tool.path}</span>
                      <span className="flex items-center gap-1 text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                        <span>打开</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}

          {/* 2. Compact List View (高密度列表模式 - 一屏浏览数十款) */}
          {viewMode === 'compact' && filteredTools.length > 0 && (
            <div className="rounded-2xl bg-card border border-border/80 shadow-sm overflow-hidden divide-y divide-border/40">
              {filteredTools.map((tool) => {
                const isFav = isFavorite(tool.id);
                const IconComponent = CATEGORY_ICON_MAP[tool.category] || Wrench;
                return (
                  <Link
                    key={tool.id}
                    href={tool.path}
                    className="flex items-center justify-between px-4 py-2.5 hover:bg-muted/40 transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1 pr-4">
                      <div className="p-1.5 rounded-lg bg-primary/10 text-primary shrink-0">
                        <IconComponent className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-semibold text-xs text-foreground group-hover:text-primary transition-colors shrink-0">
                        {tool.name}
                      </span>
                      <span className="text-[11px] text-muted-foreground truncate hidden sm:inline">
                        {tool.description}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-[11px] text-muted-foreground hidden md:inline px-1.5 py-0.5 rounded bg-muted/40">
                        {tool.path}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleFavorite(tool.id);
                        }}
                        className="p-1 text-muted-foreground hover:text-amber-500 transition-colors"
                      >
                        <Star className={`w-3.5 h-3.5 ${isFav ? 'fill-amber-500 text-amber-500' : ''}`} />
                      </button>
                      <ArrowRight className="w-3.5 h-3.5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
