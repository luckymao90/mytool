'use client';

import React, { useState, useMemo } from 'react';
import { generateRegexCode } from '@/lib/engines/format-engine';
import { CopyButton } from '../shared/CopyButton';
import { Sparkles, Code2, Check, AlertCircle } from 'lucide-react';

export function RegexTester() {
  const [pattern, setPattern] = useState('^1[3-9]\\d{9}$');
  const [flags, setFlags] = useState('gm');
  const [testText, setTestText] = useState('13800138000\n18812345678\n12345678901\nabcdefg');
  const [codeLang, setCodeLang] = useState<'javascript' | 'python' | 'golang' | 'java' | 'php' | 'csharp'>('javascript');

  const { matches, error } = useMemo(() => {
    try {
      if (!pattern) return { matches: [], error: null };
      const regex = new RegExp(pattern, flags);
      const allMatches: { text: string; index: number }[] = [];
      let m;

      if (flags.includes('g')) {
        while ((m = regex.exec(testText)) !== null) {
          allMatches.push({ text: m[0], index: m.index });
          if (m.index === regex.lastIndex) regex.lastIndex++;
        }
      } else {
        m = regex.exec(testText);
        if (m) allMatches.push({ text: m[0], index: m.index });
      }

      return { matches: allMatches, error: null };
    } catch (err: any) {
      return { matches: [], error: err.message };
    }
  }, [pattern, flags, testText]);

  const generatedCodes = useMemo(() => {
    return generateRegexCode(pattern, flags);
  }, [pattern, flags]);

  return (
    <div className="flex flex-col gap-6">
      {/* Pattern Input Toolbar */}
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="flex items-center flex-1 w-full rounded-xl bg-muted/40 border border-border overflow-hidden focus-within:border-primary">
            <span className="px-3 text-muted-foreground font-mono text-sm">/</span>
            <input
              type="text"
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              placeholder="输入正则表达式 (例如: ^1[3-9]\d{9}$)"
              className="flex-1 py-2.5 bg-transparent font-mono text-sm text-foreground focus:outline-none"
            />
            <span className="px-3 text-muted-foreground font-mono text-sm">/</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground font-medium">修饰符:</span>
            <div className="flex gap-1 bg-muted p-1 rounded-xl">
              {['g', 'i', 'm', 's'].map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => {
                    if (flags.includes(f)) setFlags(flags.replace(f, ''));
                    else setFlags(flags + f);
                  }}
                  className={`w-7 h-7 rounded-lg text-xs font-mono font-bold transition-colors ${
                    flags.includes(f)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>正则语法错误: {error}</span>
          </div>
        )}
      </div>

      {/* Test Area & Match Results */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Test Strings */}
        <div className="flex flex-col rounded-2xl bg-card border border-border shadow-sm overflow-hidden">
          <div className="px-4 py-2.5 border-b border-border/60 bg-muted/20 text-xs font-semibold text-foreground flex justify-between">
            <span>测试文本 (Test Text)</span>
            <span className="text-muted-foreground font-mono">{matches.length} 处匹配</span>
          </div>
          <textarea
            value={testText}
            onChange={(e) => setTestText(e.target.value)}
            placeholder="输入待测试匹配的文本内容..."
            className="flex-1 w-full p-4 bg-transparent font-mono text-sm text-foreground focus:outline-none min-h-[220px] resize-none"
          />
        </div>

        {/* Matches List */}
        <div className="flex flex-col rounded-2xl bg-card border border-border shadow-sm overflow-hidden">
          <div className="px-4 py-2.5 border-b border-border/60 bg-muted/20 text-xs font-semibold text-foreground flex justify-between">
            <span>匹配列表 (Matched Results)</span>
            <CopyButton
              text={matches.map((m) => m.text).join('\n')}
              label="复制全部匹配"
            />
          </div>
          <div className="p-4 flex-1 overflow-y-auto space-y-2 min-h-[220px]">
            {matches.length === 0 ? (
              <p className="text-xs text-muted-foreground py-8 text-center">无匹配项</p>
            ) : (
              matches.map((m, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-muted/30 border border-border/40 font-mono text-xs"
                >
                  <span className="font-semibold text-emerald-500">{m.text}</span>
                  <span className="text-[11px] text-muted-foreground">Index: {m.index}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Multi-language Code Generator */}
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-border/40">
          <div className="flex items-center gap-2 font-semibold text-sm">
            <Code2 className="w-4 h-4 text-primary" />
            <span>自动生成各语言调用代码</span>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {(['javascript', 'python', 'golang', 'java', 'php', 'csharp'] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => setCodeLang(lang)}
                className={`px-3 py-1 rounded-lg text-xs font-medium uppercase transition-colors ${
                  codeLang === lang
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <pre className="p-4 rounded-xl bg-muted/30 border border-border font-mono text-xs text-foreground overflow-x-auto">
            <code>{generatedCodes[codeLang]}</code>
          </pre>
          <div className="absolute top-3 right-3">
            <CopyButton text={generatedCodes[codeLang]} />
          </div>
        </div>
      </div>
    </div>
  );
}
