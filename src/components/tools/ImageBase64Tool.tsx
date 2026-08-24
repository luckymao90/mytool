'use client';

import React, { useState, useRef } from 'react';
import { Upload, Copy, Download, Image as ImageIcon, Sparkles } from 'lucide-react';
import { CopyButton } from '../shared/CopyButton';

export function ImageBase64Tool() {
  const [base64Str, setBase64Str] = useState('');
  const [imgInfo, setImgInfo] = useState<{ name: string; size: string; type: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImgInfo({
      name: file.name,
      size: `${(file.size / 1024).toFixed(2)} KB`,
      type: file.type || 'image/png',
    });

    const reader = new FileReader();
    reader.onload = (event) => {
      setBase64Str(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDownloadImage = () => {
    if (!base64Str) return;
    const a = document.createElement('a');
    a.href = base64Str;
    a.download = `image_${Date.now()}.png`;
    a.click();
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Upload Dropzone */}
      <div
        onClick={() => fileInputRef.current?.click()}
        className="flex flex-col items-center justify-center p-8 rounded-2xl border-2 border-dashed border-border/80 hover:border-primary/60 bg-muted/20 hover:bg-muted/40 cursor-pointer transition-all text-center group"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          className="hidden"
        />
        <div className="p-3 rounded-full bg-primary/10 text-primary group-hover:scale-110 transition-transform mb-3">
          <Upload className="w-6 h-6" />
        </div>
        <span className="font-semibold text-sm text-foreground">点击或拖拽上传任意图片 (PNG, JPG, GIF, SVG, WEBP)</span>
        <span className="text-xs text-muted-foreground mt-1">浏览器本地直接转换为 Base64 编码，安全私密不经过服务器</span>
      </div>

      {/* Split Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Base64 Text Output */}
        <div className="flex flex-col rounded-2xl bg-card border border-border shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/60 bg-muted/20 text-xs">
            <span className="font-semibold text-foreground">Base64 DataURI 编码串</span>
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground font-mono">{base64Str.length} 字符</span>
              <CopyButton text={base64Str} />
            </div>
          </div>
          <textarea
            value={base64Str}
            onChange={(e) => setBase64Str(e.target.value)}
            placeholder="上传图片后在此生成 Base64，或者直接粘贴 Base64 字符串以在右侧预览还原..."
            className="flex-1 w-full p-4 bg-transparent font-mono text-xs text-foreground focus:outline-none min-h-[300px] resize-none break-all"
          />
        </div>

        {/* Live Image Preview */}
        <div className="flex flex-col rounded-2xl bg-card border border-border shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/60 bg-muted/20 text-xs">
            <span className="font-semibold text-foreground">图片实时预览 (Preview)</span>
            {base64Str && (
              <button
                onClick={handleDownloadImage}
                className="flex items-center gap-1 text-primary hover:underline font-medium"
              >
                <Download className="w-3.5 h-3.5" />
                <span>下载原图</span>
              </button>
            )}
          </div>
          <div className="flex-1 p-6 flex flex-col items-center justify-center bg-muted/10 min-h-[300px]">
            {base64Str ? (
              <div className="flex flex-col items-center gap-3">
                <img
                  src={base64Str}
                  alt="Base64 Preview"
                  className="max-h-64 max-w-full rounded-xl border border-border/60 shadow-md bg-white object-contain"
                />
                {imgInfo && (
                  <div className="text-xs text-muted-foreground font-mono flex items-center gap-3">
                    <span>{imgInfo.name}</span>
                    <span>·</span>
                    <span>{imgInfo.size}</span>
                    <span>·</span>
                    <span>{imgInfo.type}</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <ImageIcon className="w-10 h-10 stroke-1" />
                <span className="text-xs">暂无图片，请在左侧上传或粘贴 Base64</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
