import React from 'react';
import Link from 'next/link';
import { CATEGORIES } from '@/config/categories.config';
import { VISIBLE_TOOLS } from '@/config/tools.config';
import { ShieldCheck, Zap, Sparkles, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-card/50 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Badges / Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-10 border-b border-border/40">
          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-muted/30 border border-border/30">
            <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-sm">极速即时响应</div>
              <div className="text-xs text-muted-foreground">95% 工具纯前端本地计算，0 延迟无等待</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-muted/30 border border-border/30">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-sm">隐私绝对安全</div>
              <div className="text-xs text-muted-foreground">敏感数据无需上传服务器，绝不留存记录</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-muted/30 border border-border/30">
            <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-500">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-sm">{VISIBLE_TOOLS.length} 款全能工具库</div>
              <div className="text-xs text-muted-foreground">覆盖开发、编码、排版、换算全场景</div>
            </div>
          </div>
        </div>

        {/* Category Sitemap Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10">
          {CATEGORIES.map((cat) => (
            <div key={cat.id} className="flex flex-col gap-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                {cat.name}
              </h4>
              <p className="text-xs text-muted-foreground/80 leading-relaxed">
                {cat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} DevTools 小站. Built with Next.js 15, Tailwind CSS & Vercel.</span>
          </div>
          <div className="flex items-center gap-4">
            <span>完全免费</span>
            <span>·</span>
            <span>离线可用</span>
            <span>·</span>
            <span>极简美学</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
