'use client';

import React, { useState } from 'react';
import { CopyButton } from '../shared/CopyButton';

interface ArticleResult {
  ok: boolean;
  message?: string;
  sourceUrl?: string;
  finalUrl?: string;
  status?: number;
  title?: string;
  byline?: string;
  excerpt?: string;
  siteName?: string;
  contentHtml?: string;
  contentText?: string;
  length?: number;
  extractor?: string;
  publishedTime?: string;
}

export function ArticleScraperTool() {
  const [url, setUrl] = useState('https://example.com');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ArticleResult | null>(null);
  const [view, setView] = useState<'text' | 'html'>('text');

  const handleQuery = async () => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch(`/api/caiji?url=${encodeURIComponent(url.trim())}`);
      const data = (await res.json()) as ArticleResult;
      setResult(data);
      setView('text');
    } catch (err) {
      setResult({ ok: false, message: err instanceof Error ? err.message : '抓取失败' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col sm:flex-row items-center gap-3">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleQuery()}
          placeholder="输入文章网址，例如 https://example.com"
          className="flex-1 w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border font-mono text-sm text-foreground focus:outline-none focus:border-primary"
        />
        <button
          type="button"
          onClick={handleQuery}
          disabled={loading}
          className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary/90 disabled:opacity-50 transition-all shadow-sm"
        >
          {loading ? '正在抽取...' : '抽取正文'}
        </button>
      </div>

      <p className="text-xs text-muted-foreground -mt-3 px-1">
        服务端抓取首屏 HTML 并用阅读模式算法抽取正文，不执行页面 JavaScript。内网地址会被拒绝。
      </p>

      {result && !result.ok && (
        <div className="p-4 rounded-2xl border border-rose-500/30 bg-rose-500/10 text-sm text-rose-600 dark:text-rose-400">
          {result.message || '抓取失败'}
        </div>
      )}

      {result?.ok && (
        <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border/40">
            <div className="flex flex-col gap-1">
              <h2 className="text-lg font-bold text-foreground leading-snug">{result.title || '未识别标题'}</h2>
              <div className="text-xs text-muted-foreground">
                {result.siteName || '未知站点'}
                {result.byline ? ` · ${result.byline}` : ''}
                {result.length ? ` · ${result.length} 字` : ''}
                {result.extractor ? ` · ${result.extractor}` : ''}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setView('text')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                  view === 'text' ? 'bg-primary text-primary-foreground border-primary' : 'border-border hover:bg-muted'
                }`}
              >
                纯文本
              </button>
              <button
                type="button"
                onClick={() => setView('html')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                  view === 'html' ? 'bg-primary text-primary-foreground border-primary' : 'border-border hover:bg-muted'
                }`}
              >
                HTML 预览
              </button>
              <CopyButton text={view === 'html' ? result.contentHtml || '' : result.contentText || ''} />
            </div>
          </div>

          {result.excerpt && (
            <p className="text-sm text-muted-foreground leading-relaxed">{result.excerpt}</p>
          )}

          {view === 'text' ? (
            <pre className="whitespace-pre-wrap break-words text-sm leading-relaxed font-sans text-foreground min-h-[240px]">
              {result.contentText}
            </pre>
          ) : (
            <iframe
              title="article-preview"
              sandbox=""
              srcDoc={result.contentHtml || '<p>无可预览 HTML</p>'}
              className="w-full min-h-[420px] rounded-xl border border-border bg-white"
            />
          )}
        </div>
      )}
    </div>
  );
}
