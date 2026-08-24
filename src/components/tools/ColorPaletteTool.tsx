'use client';

import React, { useState } from 'react';
import { CopyButton } from '../shared/CopyButton';
import { Palette, Sparkles } from 'lucide-react';
import { hexToRgb, rgbToHex } from '@/lib/engines/text-engine';

export function ColorPaletteTool() {
  const [hex, setHex] = useState('#6366f1');
  const [gradColor1, setGradColor1] = useState('#6366f1');
  const [gradColor2, setGradColor2] = useState('#ec4899');
  const [gradDeg, setGradDeg] = useState(135);

  const rgb = hexToRgb(hex) || { r: 99, g: 102, b: 241 };
  const gradientCss = `background: linear-gradient(${gradDeg}deg, ${gradColor1}, ${gradColor2});`;

  // Popular web palettes
  const popularColors = [
    { name: 'Red', hex: '#ef4444' },
    { name: 'Orange', hex: '#f97316' },
    { name: 'Amber', hex: '#f59e0b' },
    { name: 'Emerald', hex: '#10b981' },
    { name: 'Teal', hex: '#14b8a6' },
    { name: 'Cyan', hex: '#06b6d4' },
    { name: 'Sky', hex: '#0ea5e9' },
    { name: 'Blue', hex: '#3b82f6' },
    { name: 'Indigo', hex: '#6366f1' },
    { name: 'Violet', hex: '#8b5cf6' },
    { name: 'Purple', hex: '#a855f7' },
    { name: 'Pink', hex: '#ec4899' },
    { name: 'Rose', hex: '#f43f5e' },
    { name: 'Slate', hex: '#64748b' },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Color Picker Card */}
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={hex}
              onChange={(e) => setHex(e.target.value)}
              className="w-16 h-16 rounded-2xl border border-border cursor-pointer bg-transparent"
            />
            <div className="flex flex-col gap-1">
              <span className="text-xs text-muted-foreground font-semibold">选择颜色 (HEX)</span>
              <input
                type="text"
                value={hex.toUpperCase()}
                onChange={(e) => setHex(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-muted/40 border border-border font-mono font-bold text-base text-foreground focus:outline-none focus:border-primary w-36"
              />
            </div>
          </div>

          {/* Color Values Metrics */}
          <div className="grid grid-cols-2 gap-2">
            <div className="p-3 rounded-xl bg-muted/30 border border-border/40 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">RGB</span>
              <span className="text-xs font-mono font-bold text-foreground">
                rgb({rgb.r}, {rgb.g}, {rgb.b})
              </span>
            </div>
            <div className="p-3 rounded-xl bg-muted/30 border border-border/40 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">RGBA</span>
              <span className="text-xs font-mono font-bold text-foreground">
                rgba({rgb.r}, {rgb.g}, {rgb.b}, 1)
              </span>
            </div>
          </div>
        </div>

        {/* Color Preview Block */}
        <div
          className="w-full h-36 rounded-2xl shadow-lg border border-border/40 flex items-center justify-center text-white font-mono font-bold text-lg drop-shadow transition-all"
          style={{ backgroundColor: hex }}
        >
          {hex.toUpperCase()}
        </div>
      </div>

      {/* Preset Web Colors Grid */}
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col gap-3">
        <span className="text-xs font-semibold text-foreground">现代前端常用流行色彩库 (点击直接提取)</span>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2.5">
          {popularColors.map((c) => (
            <div
              key={c.hex}
              onClick={() => setHex(c.hex)}
              className="p-2.5 rounded-xl border border-border/60 hover:border-primary cursor-pointer transition-all flex items-center gap-2 group"
            >
              <div className="w-6 h-6 rounded-lg shrink-0 shadow-sm" style={{ backgroundColor: c.hex }} />
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-semibold text-foreground group-hover:text-primary truncate">{c.name}</span>
                <span className="text-[10px] font-mono text-muted-foreground">{c.hex}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CSS Gradient Generator */}
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col gap-4">
        <div className="flex items-center justify-between pb-3 border-b border-border/40">
          <div className="flex items-center gap-2 font-semibold text-sm">
            <Palette className="w-4 h-4 text-primary" />
            <span>CSS 渐变色生成器 (Gradient Generator)</span>
          </div>
          <CopyButton text={gradientCss} label="复制 CSS 代码" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground font-medium">起始色:</span>
            <input
              type="color"
              value={gradColor1}
              onChange={(e) => setGradColor1(e.target.value)}
              className="w-8 h-8 rounded-lg border border-border cursor-pointer bg-transparent"
            />
            <span className="text-xs font-mono font-bold text-foreground">{gradColor1}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground font-medium">终止色:</span>
            <input
              type="color"
              value={gradColor2}
              onChange={(e) => setGradColor2(e.target.value)}
              className="w-8 h-8 rounded-lg border border-border cursor-pointer bg-transparent"
            />
            <span className="text-xs font-mono font-bold text-foreground">{gradColor2}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground font-medium">角度 ({gradDeg}°):</span>
            <input
              type="range"
              min="0"
              max="360"
              value={gradDeg}
              onChange={(e) => setGradDeg(Number(e.target.value))}
              className="flex-1 accent-primary"
            />
          </div>
        </div>

        <div
          className="w-full h-24 rounded-xl shadow-md border border-border/40 flex items-center justify-center text-white font-mono font-bold text-sm drop-shadow"
          style={{ background: `linear-gradient(${gradDeg}deg, ${gradColor1}, ${gradColor2})` }}
        >
          {gradientCss}
        </div>
      </div>
    </div>
  );
}
