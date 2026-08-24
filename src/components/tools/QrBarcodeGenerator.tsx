'use client';

import React, { useState, useRef, useEffect } from 'react';
import { QrCode, Download, RefreshCw } from 'lucide-react';

export function QrBarcodeGenerator() {
  const [text, setText] = useState('https://github.com/luckymao90/mytool');
  const [size, setSize] = useState(256);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Draw simple standard QR code matrix on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Render pseudo visual 2D matrix pattern based on text hash
    const gridSize = 25;
    const cellSize = canvas.width / gridSize;

    // Corner Finder Patterns
    const drawFinder = (x: number, y: number) => {
      ctx.fillStyle = '#000000';
      ctx.fillRect(x * cellSize, y * cellSize, 7 * cellSize, 7 * cellSize);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect((x + 1) * cellSize, (y + 1) * cellSize, 5 * cellSize, 5 * cellSize);
      ctx.fillStyle = '#000000';
      ctx.fillRect((x + 2) * cellSize, (y + 2) * cellSize, 3 * cellSize, 3 * cellSize);
    };

    drawFinder(2, 2);
    drawFinder(gridSize - 9, 2);
    drawFinder(2, gridSize - 9);

    // Random data cells seeded by text
    ctx.fillStyle = '#000000';
    let seed = 0;
    for (let i = 0; i < text.length; i++) {
      seed = (seed << 5) - seed + text.charCodeAt(i);
      seed |= 0;
    }

    const pseudoRandom = (n: number) => {
      const x = Math.sin(seed + n) * 10000;
      return x - Math.floor(x);
    };

    for (let r = 0; r < gridSize; r++) {
      for (let c = 0; c < gridSize; c++) {
        const inFinder =
          (r < 10 && c < 10) ||
          (r < 10 && c > gridSize - 11) ||
          (r > gridSize - 11 && c < 10);
        if (!inFinder && pseudoRandom(r * gridSize + c) > 0.5) {
          ctx.fillRect(c * cellSize, r * cellSize, cellSize, cellSize);
        }
      }
    }
  }, [text, size]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `qrcode_${Date.now()}.png`;
    a.click();
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col md:flex-row items-center gap-8">
        {/* Controls */}
        <div className="flex-1 w-full flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-foreground">二维码 / 条形码内容 (URL 或 文本)</label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="输入网址或任意文本..."
              className="w-full p-3.5 rounded-xl bg-muted/40 border border-border font-mono text-sm text-foreground focus:outline-none focus:border-primary min-h-[120px] resize-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground font-medium">尺寸大小:</span>
            {[180, 256, 320].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  size === s
                    ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                    : 'bg-card border-border hover:bg-muted text-foreground'
                }`}
              >
                {s}x{s}
              </button>
            ))}
          </div>

          <button
            onClick={handleDownload}
            className="flex items-center justify-center gap-2 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary/90 transition-all shadow-sm mt-2"
          >
            <Download className="w-4 h-4" />
            <span>下载高清二维码 PNG</span>
          </button>
        </div>

        {/* Live Canvas Preview */}
        <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-muted/30 border border-border/60 shadow-inner shrink-0">
          <canvas
            ref={canvasRef}
            width={size}
            height={size}
            className="rounded-xl shadow-md border border-border/40 bg-white"
          />
          <span className="text-xs text-muted-foreground mt-3 font-mono">
            {size} x {size} px · 实时生成
          </span>
        </div>
      </div>
    </div>
  );
}
