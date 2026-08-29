'use client';

import React, { useState } from 'react';
import { CopyButton } from '../shared/CopyButton';

interface WhoisResult {
  ok: boolean;
  message?: string;
  domain?: string;
  unicodeName?: string;
  registrar?: string;
  registrarEmail?: string;
  status?: string[];
  nameservers?: string[];
  dnsNameservers?: string[];
  created?: string;
  updated?: string;
  expiry?: string;
  dnssec?: boolean;
  rdapHost?: string;
  notice?: string;
}

export function WhoisTool() {
  const [domain, setDomain] = useState('github.com');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<WhoisResult | null>(null);

  const handleQuery = async () => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch(`/api/whois?domain=${encodeURIComponent(domain.trim())}`);
      const data = (await res.json()) as WhoisResult;
      setResult(data);
    } catch (err) {
      setResult({ ok: false, message: err instanceof Error ? err.message : '查询失败' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col sm:flex-row items-center gap-3">
        <input
          type="text"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleQuery()}
          placeholder="输入域名，例如 github.com 或 https://www.example.com"
          className="flex-1 w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border font-mono text-sm text-foreground focus:outline-none focus:border-primary"
        />
        <button
          type="button"
          onClick={handleQuery}
          disabled={loading}
          className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary/90 disabled:opacity-50 transition-all shadow-sm"
        >
          {loading ? '正在查询...' : '查询 WHOIS'}
        </button>
      </div>

      <p className="text-xs text-muted-foreground -mt-3 px-1">
        基于 RDAP（WHOIS 的现代替代协议）。部分国家/地区后缀（含部分 .cn）未提供公开 RDAP，此时会回退展示 DNS NS。
      </p>

      {result && !result.ok && (
        <div className="p-4 rounded-2xl border border-rose-500/30 bg-rose-500/10 text-sm text-rose-600 dark:text-rose-400">
          {result.message || '查询失败'}
        </div>
      )}

      {result?.ok && (
        <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between pb-3 border-b border-border/40">
            <span className="text-sm font-semibold text-foreground">RDAP 注册信息</span>
            <CopyButton text={JSON.stringify(result, null, 2)} label="复制 JSON" />
          </div>

          {result.notice && (
            <div className="px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-700 dark:text-amber-400">
              {result.notice}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <Field label="域名" value={result.unicodeName || result.domain} />
            <Field label="注册商" value={result.registrar || '—'} />
            <Field label="注册商邮箱" value={result.registrarEmail || '—'} />
            <Field label="创建时间" value={formatDate(result.created)} />
            <Field label="到期时间" value={formatDate(result.expiry)} />
            <Field label="更新时间" value={formatDate(result.updated)} />
            <Field label="DNSSEC" value={result.dnssec == null ? '—' : result.dnssec ? '已启用' : '未启用'} />
            <Field label="RDAP 节点" value={result.rdapHost || '—'} />
          </div>

          {!!result.status?.length && (
            <TagList title="域名状态" items={result.status} />
          )}
          {!!result.nameservers?.length && (
            <TagList title="RDAP 名称服务器" items={result.nameservers} />
          )}
          {!!result.dnsNameservers?.length && (
            <TagList title="当前 DNS NS" items={result.dnsNameservers} />
          )}
        </div>
      )}
    </div>
  );
}

function Field({ label, value }: { label: string; value?: string }) {
  return (
    <div className="p-4 rounded-xl bg-muted/30 border border-border/40 flex flex-col gap-1">
      <span className="text-xs text-muted-foreground font-medium">{label}</span>
      <span className="text-sm font-semibold font-mono text-foreground break-all">{value || '—'}</span>
    </div>
  );
}

function TagList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs text-muted-foreground font-medium">{title}</span>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="px-2.5 py-1 rounded-lg bg-muted/40 border border-border/50 font-mono text-xs text-foreground"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function formatDate(value?: string) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toISOString().replace('T', ' ').replace(/\.\d+Z$/, ' UTC');
}
