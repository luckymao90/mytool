'use client';

import React, { useState, useMemo } from 'react';
import { computeDiff } from '@/lib/engines/text-engine';
import { Sparkles, Trash2, ArrowRightLeft } from 'lucide-react';

export function DiffViewer() {
  const [text1, setText1] = useState('function greeting(name) {\n  console.log("Hello, " + name);\n  return true;\n}');
  const [text2, setText2] = useState('function greeting(name, age) {\n  console.log(`Hello, ${name}, age: ${age}`);\n  return true;\n}');

  const diffs = useMemo(() => {
    return computeDiff(text1, text2);
  }, [text1, text2]);

  return (
    <div className="flex flex-col gap-6">
      {/* Editor Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col rounded-2xl bg-card border border-border shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/60 bg-muted/20 text-xs">
            <span className="font-semibold text-rose-500">原内容 (Original Text)</span>
            <span className="text-muted-foreground font-mono">{text1.length} 字符</span>
          </div>
          <textarea
            value={text1}
            onChange={(e) => setText1(e.target.value)}
            className="flex-1 w-full p-4 bg-transparent text-sm font-mono text-foreground focus:outline-none min-h-[220px] resize-none"
          />
        </div>

        <div className="flex flex-col rounded-2xl bg-card border border-border shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/60 bg-muted/20 text-xs">
            <span className="font-semibold text-emerald-500">修改后内容 (Modified Text)</span>
            <span className="text-muted-foreground font-mono">{text2.length} 字符</span>
          </div>
          <textarea
            value={text2}
            onChange={(e) => setText2(e.target.value)}
            className="flex-1 w-full p-4 bg-transparent text-sm font-mono text-foreground focus:outline-none min-h-[220px] resize-none"
          />
        </div>
      </div>

      {/* Diff Result View */}
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col gap-3">
        <div className="flex items-center justify-between pb-3 border-b border-border/40">
          <span className="text-sm font-semibold text-foreground">差异比对结果 (Diff Comparison)</span>
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1.5 text-rose-500">
              <span className="w-2.5 h-2.5 rounded bg-rose-500/20 border border-rose-500" />
              <span>删除</span>
            </span>
            <span className="flex items-center gap-1.5 text-emerald-500">
              <span className="w-2.5 h-2.5 rounded bg-emerald-500/20 border border-emerald-500" />
              <span>新增</span>
            </span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-muted/30 border border-border font-mono text-xs sm:text-sm whitespace-pre-wrap break-words leading-relaxed min-h-[160px]">
          {diffs.map(([type, text], idx) => {
            if (type === -1) {
              return (
                <span
                  key={idx}
                  className="bg-rose-500/20 text-rose-600 dark:text-rose-400 line-through px-1 rounded mx-0.5"
                >
                  {text}
                </span>
              );
            } else if (type === 1) {
              return (
                <span
                  key={idx}
                  className="bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-semibold px-1 rounded mx-0.5"
                >
                  {text}
                </span>
              );
            }
            return <span key={idx}>{text}</span>;
          })}
        </div>
      </div>
    </div>
  );
}
