'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { Wrench, Search, Sun, Moon, Star, Github, Sparkles, Laptop } from 'lucide-react';
import { useAppStore } from '@/store/useStore';
import { TOOLS_MAP, VISIBLE_TOOLS } from '@/config/tools.config';

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { setCmdKOpen, favorites } = useAppStore();
  const [showFavDropdown, setShowFavDropdown] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:scale-105 transition-transform duration-200">
              <Wrench className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-base tracking-tight bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text">
                DevTools 小站
              </span>
              <span className="text-[10px] text-muted-foreground font-medium -mt-0.5">
                现代开发者全能工具箱
              </span>
            </div>
          </Link>
        </div>

        {/* Global Search Trigger (Raycast style) */}
        <div className="flex-1 max-w-md mx-4 hidden md:block">
          <button
            type="button"
            onClick={() => setCmdKOpen(true)}
            className="w-full flex items-center justify-between px-3.5 py-2 text-sm text-muted-foreground bg-muted/50 hover:bg-muted/80 border border-border/60 rounded-xl transition-all duration-200 shadow-sm hover:border-primary/40"
          >
            <div className="flex items-center gap-2.5">
              <Search className="w-4 h-4 text-muted-foreground/70" />
              <span>搜索 {VISIBLE_TOOLS.length} 款工具 (拼音/英文/功能)...</span>
            </div>
            <kbd className="hidden sm:inline-flex h-5 items-center gap-1 rounded bg-background px-2 font-mono text-[11px] font-medium text-muted-foreground border border-border">
              <span>⌘</span>K
            </kbd>
          </button>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Mobile Search Button */}
          <button
            type="button"
            onClick={() => setCmdKOpen(true)}
            className="md:hidden p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-xl transition-colors"
            title="搜索工具"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Favorites Popover */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowFavDropdown(!showFavDropdown)}
              className="p-2 text-muted-foreground hover:text-amber-500 hover:bg-amber-500/10 rounded-xl transition-colors relative"
              title="我的收藏"
            >
              <Star className={`w-5 h-5 ${favorites.length > 0 ? 'fill-amber-500 text-amber-500' : ''}`} />
              {favorites.length > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-2 w-2 rounded-full bg-amber-500" />
              )}
            </button>

            {showFavDropdown && (
              <div className="absolute right-0 mt-2 w-72 p-3 bg-card border border-border rounded-2xl shadow-xl z-50 animate-in fade-in zoom-in-95">
                <div className="flex items-center justify-between pb-2 border-b border-border/60 mb-2">
                  <div className="flex items-center gap-1.5 font-semibold text-xs text-foreground">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    <span>我的收藏 ({favorites.length})</span>
                  </div>
                </div>
                {favorites.length === 0 ? (
                  <p className="text-xs text-muted-foreground py-4 text-center">暂无收藏，点击工具页面的 ⭐ 即可添加</p>
                ) : (
                  <div className="flex flex-col gap-1 max-h-60 overflow-y-auto">
                    {favorites.map((id) => {
                      const tool = TOOLS_MAP.get(id);
                      if (!tool || tool.hidden) return null;
                      return (
                        <Link
                          key={id}
                          href={tool.path}
                          onClick={() => setShowFavDropdown(false)}
                          className="flex items-center justify-between px-2.5 py-2 text-xs font-medium text-foreground hover:bg-muted rounded-lg transition-colors"
                        >
                          <span>{tool.name}</span>
                          <span className="text-[10px] text-muted-foreground">{tool.path}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          {mounted && (
            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-xl transition-colors"
              title={theme === 'dark' ? '切换为浅色模式' : '切换为深色模式'}
            >
              {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
            </button>
          )}

          {/* GitHub link */}
          <a
            href="https://github.com/luckymao90/mytool"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-xl transition-colors"
            title="GitHub 仓库"
          >
            <Github className="w-5 h-5" />
          </a>
        </div>
      </div>
    </header>
  );
}
