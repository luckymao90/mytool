'use client';

import React, { useEffect, useState, useMemo, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, Star, ArrowRight, CornerDownLeft, Sparkles } from 'lucide-react';
import { useAppStore } from '@/store/useStore';
import { VISIBLE_TOOLS, ToolMetadata } from '@/config/tools.config';
import { CATEGORIES } from '@/config/categories.config';

export function CommandPalette() {
  const router = useRouter();
  const { isCmdKOpen, setCmdKOpen, history, favorites, toggleFavorite, isFavorite } = useAppStore();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Global keybinding for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdKOpen(!isCmdKOpen);
      } else if (e.key === 'Escape' && isCmdKOpen) {
        setCmdKOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCmdKOpen, setCmdKOpen]);

  // Focus input when opened
  useEffect(() => {
    if (isCmdKOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setSelectedIndex(0);
    } else {
      setQuery('');
      setSelectedCategory('all');
    }
  }, [isCmdKOpen]);

  // Filter tools
  const filteredTools = useMemo(() => {
    let list = VISIBLE_TOOLS;
    if (selectedCategory !== 'all') {
      list = list.filter((t) => t.category === selectedCategory);
    }
    if (!query.trim()) return list.slice(0, 30);

    const q = query.toLowerCase().trim();
    return list
      .filter((t) => {
        const matchName = t.name.toLowerCase().includes(q);
        const matchId = t.id.toLowerCase().includes(q);
        const matchDesc = t.description.toLowerCase().includes(q);
        const matchKeywords = t.keywords.some((k) => k.toLowerCase().includes(q));
        return matchName || matchId || matchDesc || matchKeywords;
      })
      .slice(0, 30);
  }, [query, selectedCategory]);

  const handleSelectTool = (tool: ToolMetadata) => {
    setCmdKOpen(false);
    router.push(tool.path);
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < filteredTools.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : filteredTools.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredTools[selectedIndex]) {
        handleSelectTool(filteredTools[selectedIndex]);
      }
    }
  };

  if (!isCmdKOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-background/80 backdrop-blur-md animate-in fade-in duration-150">
      {/* Backdrop click */}
      <div className="fixed inset-0" onClick={() => setCmdKOpen(false)} />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-card border border-border rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[80vh] animate-in zoom-in-95 duration-150">
        {/* Search Header */}
        <div className="flex items-center px-4 border-b border-border/60">
          <Search className="w-5 h-5 text-muted-foreground mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="搜索工具名称、功能、拼音缩写 (例如: json, md5, 驼峰, diff)..."
            className="w-full h-14 bg-transparent text-foreground placeholder:text-muted-foreground text-sm focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1.5 text-muted-foreground hover:text-foreground rounded-lg transition-colors mr-2"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="px-2 py-1 text-[10px] font-mono font-semibold text-muted-foreground bg-muted border border-border rounded">
            ESC
          </kbd>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 px-4 py-2.5 overflow-x-auto border-b border-border/40 bg-muted/20 text-xs no-scrollbar">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSelectedIndex(0);
            }}
            className={`px-2.5 py-1 rounded-lg font-medium transition-colors shrink-0 ${
              selectedCategory === 'all'
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
          >
            全部 ({VISIBLE_TOOLS.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setSelectedCategory(cat.id);
                setSelectedIndex(0);
              }}
              className={`px-2.5 py-1 rounded-lg font-medium transition-colors shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Search Results List */}
        <div className="flex-1 overflow-y-auto p-2 divide-y divide-border/30">
          {filteredTools.length === 0 ? (
            <div className="p-10 text-center text-muted-foreground text-sm">
              <p>未找到匹配 &quot;{query}&quot; 的工具</p>
              <p className="text-xs text-muted-foreground/60 mt-1">请尝试更换关键字或切换分类</p>
            </div>
          ) : (
            filteredTools.map((tool, idx) => {
              const isSelected = idx === selectedIndex;
              const isFav = isFavorite(tool.id);
              return (
                <div
                  key={tool.id}
                  onClick={() => handleSelectTool(tool)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-xl cursor-pointer transition-all duration-150 ${
                    isSelected ? 'bg-primary/10 border-primary/20 text-foreground' : 'hover:bg-muted/50 text-foreground/90'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0 pr-4">
                    <div className="flex flex-col min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm truncate">{tool.name}</span>
                        <span className="text-[11px] font-mono text-muted-foreground px-1.5 py-0.5 rounded bg-muted">
                          {tool.path}
                        </span>
                      </div>
                      <span className="text-xs text-muted-foreground truncate mt-0.5">
                        {tool.description}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(tool.id);
                      }}
                      className="p-1.5 text-muted-foreground hover:text-amber-500 rounded-lg transition-colors"
                      title={isFav ? '取消收藏' : '加入收藏'}
                    >
                      <Star className={`w-4 h-4 ${isFav ? 'fill-amber-500 text-amber-500' : ''}`} />
                    </button>
                    {isSelected && (
                      <span className="flex items-center gap-1 text-[11px] text-primary font-medium">
                        <span>打开</span>
                        <CornerDownLeft className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-muted/40 border-t border-border/60 text-[11px] text-muted-foreground">
          <div className="flex items-center gap-3">
            <span>↑↓ 导航</span>
            <span>↵ 确认选择</span>
            <span>ESC 关闭</span>
          </div>
          <span>共找到 {filteredTools.length} 款工具</span>
        </div>
      </div>
    </div>
  );
}
