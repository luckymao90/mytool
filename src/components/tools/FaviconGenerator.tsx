'use client';

import React, { useState, useRef } from 'react';
import { Upload, Download, Image as ImageIcon, Sparkles, Check } from 'lucide-react';

export function FaviconGenerator() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<number>(32);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      setImageSrc(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const generateAndDownloadIco = () => {
    if (!imageSrc) return;
    const img = new Image();
    img.src = imageSrc;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = selectedSize;
      canvas.height = selectedSize;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.drawImage(img, 0, 0, selectedSize, selectedSize);

      canvas.toBlob((blob) => {
        if (!blob) return;
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'favicon.ico';
        a.click();
      }, 'image/x-icon');
    };
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Upload & Settings Card */}
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col md:flex-row items-center gap-6">
        {/* Dropzone */}
        <div
          onClick={() => fileInputRef.current?.click()}
          className="flex-1 w-full flex flex-col items-center justify-center p-8 rounded-xl border-2 border-dashed border-border/80 hover:border-primary/60 bg-muted/20 hover:bg-muted/40 cursor-pointer transition-all text-center group"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/gif,image/webp"
            onChange={handleFileUpload}
            className="hidden"
          />
          <div className="p-3 rounded-full bg-primary/10 text-primary group-hover:scale-110 transition-transform mb-3">
            <Upload className="w-6 h-6" />
          </div>
          <span className="font-semibold text-sm text-foreground">点击上传图片 (JPG, PNG, GIF, WEBP)</span>
          <span className="text-xs text-muted-foreground mt-1">支持拖拽上传，系统自动在浏览器内生成 ICO 图标</span>
        </div>

        {/* Preview & Options */}
        <div className="flex flex-col gap-4 w-full md:w-80">
          <div>
            <label className="text-xs font-semibold text-foreground mb-2 block">
              选择目标图标尺寸：
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[16, 32, 48, 64, 128].map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                    selectedSize === size
                      ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                      : 'bg-card border-border hover:bg-muted text-foreground'
                  }`}
                >
                  {size}x{size} px
                </button>
              ))}
            </div>
          </div>

          {imageSrc && (
            <div className="flex flex-col gap-3 p-4 rounded-xl bg-muted/30 border border-border/40">
              <span className="text-xs text-muted-foreground font-medium">预览效果 ({selectedSize}px):</span>
              <div className="flex items-center gap-4">
                <img
                  src={imageSrc}
                  alt="Favicon Preview"
                  className="rounded-lg border border-border shadow-sm bg-white"
                  style={{ width: selectedSize, height: selectedSize }}
                />
                <span className="text-xs font-mono text-muted-foreground">favicon_{selectedSize}x{selectedSize}.ico</span>
              </div>
            </div>
          )}

          <button
            onClick={generateAndDownloadIco}
            disabled={!imageSrc}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-xs bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>下载 Favicon.ico 图标</span>
          </button>
        </div>
      </div>
    </div>
  );
}
