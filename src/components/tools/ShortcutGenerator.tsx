'use client';

import React, { useState } from 'react';
import { Download, Monitor, Sparkles } from 'lucide-react';
import { CopyButton } from '../shared/CopyButton';

export function ShortcutGenerator() {
  const [name, setName] = useState('DevTools 开发者工具箱');
  const [url, setUrl] = useState('https://devtools.vercel.app');

  const shortcutContent = `[InternetShortcut]\nURL=${url}\nIconIndex=0`;

  const handleDownload = () => {
    const blob = new Blob([shortcutContent], { type: 'application/octet-stream' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${name || 'shortcut'}.url`;
    a.click();
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1 w-full flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-foreground">快捷方式名称</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="例如: 百度搜索"
              className="w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border text-sm text-foreground focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-foreground">目标网址链接 (URL)</label>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://..."
              className="w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border font-mono text-sm text-foreground focus:outline-none focus:border-primary"
            />
          </div>

          <button
            onClick={handleDownload}
            className="flex items-center justify-center gap-2 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary/90 transition-all shadow-sm mt-2"
          >
            <Download className="w-4 h-4" />
            <span>立即下载 Windows 桌面快捷方式 (.url)</span>
          </button>
        </div>

        <div className="w-full md:w-72 p-6 rounded-2xl bg-muted/30 border border-border flex flex-col items-center justify-center text-center gap-3">
          <div className="p-4 rounded-2xl bg-primary/10 text-primary shadow-sm">
            <Monitor className="w-8 h-8" />
          </div>
          <span className="font-semibold text-sm text-foreground">{name || '快捷方式'}</span>
          <span className="text-xs font-mono text-muted-foreground truncate max-w-[200px]">{url}</span>
          <span className="text-[11px] text-muted-foreground/80 mt-2">
            下载后双击即可在默认浏览器中秒开目标网址
          </span>
        </div>
      </div>
    </div>
  );
}
