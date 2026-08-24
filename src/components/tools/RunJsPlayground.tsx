'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Sparkles } from 'lucide-react';

export function RunJsPlayground() {
  const [html, setHtml] = useState('<div class="box">\n  <h1>Hello RunJS! 🚀</h1>\n  <p>点击按钮测试交互效果：</p>\n  <button id="btn">点击我</button>\n  <p id="output"></p>\n</div>');
  const [css, setCss] = useState('body {\n  font-family: system-ui, sans-serif;\n  padding: 24px;\n  background: #f8fafc;\n}\n.box {\n  background: #ffffff;\n  padding: 24px;\n  border-radius: 16px;\n  box-shadow: 0 4px 12px rgba(0,0,0,0.05);\n}\nh1 { color: #6366f1; margin-top: 0; }\nbutton {\n  background: #6366f1;\n  color: #fff;\n  border: none;\n  padding: 8px 16px;\n  border-radius: 8px;\n  cursor: pointer;\n  font-weight: bold;\n}');
  const [js, setJs] = useState('let count = 0;\ndocument.getElementById("btn").addEventListener("click", () => {\n  count++;\n  document.getElementById("output").innerText = `按钮已被点击 ${count} 次！`;\n});');
  const [activeTab, setActiveTab] = useState<'html' | 'css' | 'js'>('html');
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const runCode = () => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const source = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>${css}</style>
        </head>
        <body>
          ${html}
          <script>${js}<\/script>
        </body>
      </html>
    `;

    iframe.srcdoc = source;
  };

  useEffect(() => {
    runCode();
  }, []);

  return (
    <div className="flex flex-col gap-4">
      {/* Action Toolbar */}
      <div className="flex items-center justify-between p-3 rounded-2xl bg-card border border-border shadow-sm">
        <div className="flex items-center gap-1.5">
          {(['html', 'css', 'js'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold uppercase transition-colors ${
                activeTab === tab
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <button
          onClick={runCode}
          className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-500 text-white font-semibold text-xs hover:bg-emerald-600 transition-colors shadow-sm"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>运行代码 (Run)</span>
        </button>
      </div>

      {/* Grid: Editor Left, Live Iframe Right */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-[460px]">
        {/* Editor Box */}
        <div className="flex flex-col rounded-2xl bg-card border border-border shadow-sm overflow-hidden">
          <div className="px-4 py-2 border-b border-border/60 bg-muted/20 text-xs font-semibold text-foreground uppercase">
            {activeTab} 源码编辑
          </div>
          {activeTab === 'html' && (
            <textarea
              value={html}
              onChange={(e) => setHtml(e.target.value)}
              className="flex-1 w-full p-4 bg-transparent font-mono text-xs text-foreground focus:outline-none min-h-[400px] resize-none"
            />
          )}
          {activeTab === 'css' && (
            <textarea
              value={css}
              onChange={(e) => setCss(e.target.value)}
              className="flex-1 w-full p-4 bg-transparent font-mono text-xs text-foreground focus:outline-none min-h-[400px] resize-none"
            />
          )}
          {activeTab === 'js' && (
            <textarea
              value={js}
              onChange={(e) => setJs(e.target.value)}
              className="flex-1 w-full p-4 bg-transparent font-mono text-xs text-foreground focus:outline-none min-h-[400px] resize-none"
            />
          )}
        </div>

        {/* Live Sandboxed Preview */}
        <div className="flex flex-col rounded-2xl bg-card border border-border shadow-sm overflow-hidden">
          <div className="px-4 py-2 border-b border-border/60 bg-muted/20 text-xs font-semibold text-foreground">
            实时沙盒渲染效果 (Live Preview)
          </div>
          <iframe
            ref={iframeRef}
            sandbox="allow-scripts"
            className="flex-1 w-full bg-white border-0 min-h-[400px]"
            title="Preview"
          />
        </div>
      </div>
    </div>
  );
}
