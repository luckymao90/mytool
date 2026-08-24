'use client';

import React, { useState, useEffect } from 'react';
import { Monitor, Cpu, Wifi, Battery, Globe, Sparkles } from 'lucide-react';
import { CopyButton } from '../shared/CopyButton';

export function BrowserInfoDetector() {
  const [info, setInfo] = useState<any>({});

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Detect GPU
    let gpu = '未知 GPU';
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (gl) {
        const debugInfo = (gl as any).getExtension('WEBGL_debug_renderer_info');
        if (debugInfo) {
          gpu = (gl as any).getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
        }
      }
    } catch {}

    setInfo({
      ua: navigator.userAgent,
      platform: navigator.platform,
      language: navigator.language,
      cookiesEnabled: navigator.cookieEnabled ? '是' : '否',
      online: navigator.onLine ? '在线 (Online)' : '离线 (Offline)',
      screenWidth: `${window.screen.width} x ${window.screen.height} px`,
      windowSize: `${window.innerWidth} x ${window.innerHeight} px`,
      colorDepth: `${window.screen.colorDepth} bit`,
      pixelRatio: `${window.devicePixelRatio}x`,
      cores: `${navigator.hardwareConcurrency || '未知'} 核心`,
      gpu,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    });
  }, []);

  return (
    <div className="flex flex-col gap-6">
      {/* User-Agent Box */}
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-foreground">User-Agent 客户端字符串</span>
          <CopyButton text={info.ua || ''} />
        </div>
        <div className="p-3.5 rounded-xl bg-muted/40 font-mono text-xs text-foreground/90 break-all leading-relaxed">
          {info.ua || '正在读取客户端信息...'}
        </div>
      </div>

      {/* Grid of hardware & system specs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-card border border-border flex flex-col gap-1">
          <span className="text-xs text-muted-foreground font-medium">操作系统平台</span>
          <span className="text-base font-bold font-mono text-foreground">{info.platform}</span>
        </div>

        <div className="p-4 rounded-2xl bg-card border border-border flex flex-col gap-1">
          <span className="text-xs text-muted-foreground font-medium">屏幕分辨率 (Screen)</span>
          <span className="text-base font-bold font-mono text-primary">{info.screenWidth}</span>
        </div>

        <div className="p-4 rounded-2xl bg-card border border-border flex flex-col gap-1">
          <span className="text-xs text-muted-foreground font-medium">浏览器可视视口 (Viewport)</span>
          <span className="text-base font-bold font-mono text-foreground">{info.windowSize}</span>
        </div>

        <div className="p-4 rounded-2xl bg-card border border-border flex flex-col gap-1">
          <span className="text-xs text-muted-foreground font-medium">CPU 逻辑核心数</span>
          <span className="text-base font-bold font-mono text-emerald-500">{info.cores}</span>
        </div>

        <div className="p-4 rounded-2xl bg-card border border-border flex flex-col gap-1">
          <span className="text-xs text-muted-foreground font-medium">设备像素比 (DPR)</span>
          <span className="text-base font-bold font-mono text-foreground">{info.pixelRatio}</span>
        </div>

        <div className="p-4 rounded-2xl bg-card border border-border flex flex-col gap-1">
          <span className="text-xs text-muted-foreground font-medium">网络连接状态</span>
          <span className="text-base font-bold font-mono text-emerald-500">{info.online}</span>
        </div>

        <div className="p-4 rounded-2xl bg-card border border-border flex flex-col gap-1 sm:col-span-2 md:col-span-3">
          <span className="text-xs text-muted-foreground font-medium">显卡渲染引擎 (WebGL GPU)</span>
          <span className="text-xs font-bold font-mono text-foreground break-all">{info.gpu}</span>
        </div>
      </div>
    </div>
  );
}
