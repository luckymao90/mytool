'use client';

import React, { useState } from 'react';
import { ShieldAlert, ShieldCheck, ShieldQuestion } from 'lucide-react';
import { CopyButton } from '../shared/CopyButton';

interface WechatResult {
  ok: boolean;
  message?: string;
  url?: string;
  blocked?: boolean | null;
  level?: 'safe' | 'blocked' | 'unknown';
  statusText?: string;
  source?: string;
  officialChecker?: string;
  checkedAt?: string;
  hint?: string;
}

export function WechatCheckTool() {
  const [url, setUrl] = useState('https://www.qq.com');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<WechatResult | null>(null);

  const handleQuery = async () => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch(`/api/wechat-check?url=${encodeURIComponent(url.trim())}`);
      const data = (await res.json()) as WechatResult;
      setResult(data);
    } catch (err) {
      setResult({ ok: false, message: err instanceof Error ? err.message : '检测失败' });
    } finally {
      setLoading(false);
    }
  };

  const level = result?.ok ? result.level : undefined;

  return (
    <div className="flex flex-col gap-6">
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col sm:flex-row items-center gap-3">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleQuery()}
          placeholder="输入要检测的网址，例如 https://example.com"
          className="flex-1 w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border font-mono text-sm text-foreground focus:outline-none focus:border-primary"
        />
        <button
          type="button"
          onClick={handleQuery}
          disabled={loading}
          className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary/90 disabled:opacity-50 transition-all shadow-sm"
        >
          {loading ? '正在检测...' : '检测拦截状态'}
        </button>
      </div>

      <p className="text-xs text-muted-foreground -mt-3 px-1">
        结果来自腾讯网址安全中心公开查询或（可选）公众号短链接口，不是微信客户端本地黑名单，也不能覆盖所有「打开即提示」的场景。
      </p>

      {result && !result.ok && (
        <div className="p-4 rounded-2xl border border-rose-500/30 bg-rose-500/10 text-sm text-rose-600 dark:text-rose-400">
          {result.message || '检测失败'}
        </div>
      )}

      {result?.ok && (
        <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col gap-5">
          <div className="flex items-center justify-between pb-3 border-b border-border/40">
            <span className="text-sm font-semibold text-foreground">检测结果</span>
            <CopyButton text={JSON.stringify(result, null, 2)} label="复制 JSON" />
          </div>

          <div
            className={`flex items-start gap-4 p-5 rounded-2xl border ${
              level === 'blocked'
                ? 'bg-rose-500/10 border-rose-500/30'
                : level === 'safe'
                  ? 'bg-emerald-500/10 border-emerald-500/30'
                  : 'bg-muted/40 border-border'
            }`}
          >
            {level === 'blocked' ? (
              <ShieldAlert className="w-8 h-8 text-rose-500 shrink-0" />
            ) : level === 'safe' ? (
              <ShieldCheck className="w-8 h-8 text-emerald-500 shrink-0" />
            ) : (
              <ShieldQuestion className="w-8 h-8 text-muted-foreground shrink-0" />
            )}
            <div className="flex flex-col gap-1">
              <span className="text-lg font-bold text-foreground">
                {level === 'blocked' ? '已被拦截' : level === 'safe' ? '未被拦截' : '无法判定'}
              </span>
              <span className="text-sm text-muted-foreground">{result.statusText}</span>
            </div>
          </div>

          {result.hint && (
            <div className="px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-700 dark:text-amber-400 leading-relaxed">
              {result.hint}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-muted/30 border border-border/40">
              <div className="text-xs text-muted-foreground mb-1">检测网址</div>
              <div className="font-mono text-sm break-all">{result.url}</div>
            </div>
            <div className="p-4 rounded-xl bg-muted/30 border border-border/40">
              <div className="text-xs text-muted-foreground mb-1">检测时间</div>
              <div className="font-mono text-sm">{result.checkedAt}</div>
            </div>
          </div>

          {result.officialChecker && (
            <a
              href={result.officialChecker}
              target="_blank"
              rel="noreferrer"
              className="self-start px-4 py-2 rounded-xl border border-border text-xs font-semibold hover:bg-muted transition-colors"
            >
              前往腾讯网址安全中心核对
            </a>
          )}
        </div>
      )}
    </div>
  );
}
