'use client';

import React, { useState } from 'react';
import { CopyButton } from '../shared/CopyButton';
import { Sparkles, ArrowRightLeft } from 'lucide-react';

export function PxRemConverter() {
  const [baseSize, setBaseSize] = useState<number>(16);
  const [viewportWidth, setViewportWidth] = useState<number>(375);
  const [pxValue, setPxValue] = useState<string>('32');
  const [remValue, setRemValue] = useState<string>('2');
  const [cssCode, setCssCode] = useState<string>('font-size: 24px;\npadding: 16px 32px;\nmargin-top: 48px;');

  const handlePxChange = (v: string) => {
    setPxValue(v);
    const num = parseFloat(v);
    if (!isNaN(num) && baseSize > 0) {
      setRemValue(String(Number((num / baseSize).toFixed(4))));
    }
  };

  const handleRemChange = (v: string) => {
    setRemValue(v);
    const num = parseFloat(v);
    if (!isNaN(num)) {
      setPxValue(String(Number((num * baseSize).toFixed(4))));
    }
  };

  // Convert CSS snippet
  const convertedCss = React.useMemo(() => {
    return cssCode.replace(/(\d+(\.\d+)?)px/gi, (_, val) => {
      const rem = parseFloat(val) / baseSize;
      return `${Number(rem.toFixed(4))}rem`;
    });
  }, [cssCode, baseSize]);

  return (
    <div className="flex flex-col gap-6">
      {/* Base Settings Card */}
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold text-foreground">基准根字号 (Root Font Size): {baseSize}px</label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              value={baseSize}
              onChange={(e) => setBaseSize(Number(e.target.value) || 16)}
              className="w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border font-mono text-sm text-foreground focus:outline-none focus:border-primary"
            />
            <div className="flex gap-1">
              {[16, 37.5, 75, 100].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setBaseSize(preset)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    baseSize === preset ? 'bg-primary text-primary-foreground border-primary' : 'bg-card border-border hover:bg-muted'
                  }`}
                >
                  {preset}px
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold text-foreground">设计稿宽度 (Viewport Width): {viewportWidth}px</label>
          <input
            type="number"
            value={viewportWidth}
            onChange={(e) => setViewportWidth(Number(e.target.value) || 375)}
            className="w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border font-mono text-sm text-foreground focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      {/* Quick Calculator */}
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-foreground">像素值 (px)</span>
          <div className="relative">
            <input
              type="number"
              value={pxValue}
              onChange={(e) => handlePxChange(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-muted/40 border border-border font-mono text-lg font-bold text-foreground focus:outline-none focus:border-primary"
            />
            <span className="absolute right-4 top-3.5 text-xs text-muted-foreground font-mono">px</span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-foreground">根单位 (rem)</span>
          <div className="relative">
            <input
              type="number"
              value={remValue}
              onChange={(e) => handleRemChange(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-muted/40 border border-border font-mono text-lg font-bold text-primary focus:outline-none focus:border-primary"
            />
            <span className="absolute right-4 top-3.5 text-xs text-muted-foreground font-mono">rem</span>
          </div>
        </div>
      </div>

      {/* CSS Batch Converter */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="flex flex-col rounded-2xl bg-card border border-border shadow-sm overflow-hidden">
          <div className="px-4 py-2.5 border-b border-border/60 bg-muted/20 text-xs font-semibold text-foreground">
            原始 CSS 代码 (px)
          </div>
          <textarea
            value={cssCode}
            onChange={(e) => setCssCode(e.target.value)}
            className="flex-1 w-full p-4 bg-transparent font-mono text-sm text-foreground focus:outline-none min-h-[160px] resize-none"
          />
        </div>

        <div className="flex flex-col rounded-2xl bg-card border border-border shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/60 bg-muted/20 text-xs">
            <span className="font-semibold text-foreground">批量转换后的 CSS (rem)</span>
            <CopyButton text={convertedCss} />
          </div>
          <textarea
            readOnly
            value={convertedCss}
            className="flex-1 w-full p-4 bg-muted/10 font-mono text-sm text-foreground focus:outline-none min-h-[160px] resize-none"
          />
        </div>
      </div>
    </div>
  );
}
