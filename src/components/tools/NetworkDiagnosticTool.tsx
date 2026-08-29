'use client';

import React, { useState, useEffect } from 'react';
import { Globe, Send, RefreshCw, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { CopyButton } from '../shared/CopyButton';

interface NetworkDiagnosticToolProps {
  toolId: string;
}

export function NetworkDiagnosticTool({ toolId }: NetworkDiagnosticToolProps) {
  const [url, setUrl] = useState('https://example.com');
  const [ip, setIp] = useState('');
  const [wsUrl, setWsUrl] = useState('wss://echo.websocket.org');
  const [wsMessages, setWsMessages] = useState<string[]>([]);
  const [wsInput, setWsInput] = useState('Hello WebSocket 2026');
  const [wsStatus, setWsStatus] = useState<'disconnected' | 'connecting' | 'connected'>('disconnected');
  const [wsClient, setWsClient] = useState<WebSocket | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  // Auto fetch client IP on mount if toolId is ip
  useEffect(() => {
    if (toolId === 'ip') {
      handleLookupIP();
    }
  }, [toolId]);

  const handleLookupIP = async () => {
    setLoading(true);
    setResult(null);
    try {
      const qs = ip.trim() ? `?ip=${encodeURIComponent(ip.trim())}` : '';
      const res = await fetch(`/api/ip${qs}`);
      const data = await res.json();
      setResult(data);
    } catch (err) {
      setResult({
        ok: false,
        message: err instanceof Error ? err.message : '查询失败',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDiagnose = async () => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch(`/api/seo-meta?url=${encodeURIComponent(url)}`);
      const data = await res.json();
      setResult(data);
    } catch (err) {
      setResult({
        ok: false,
        message: err instanceof Error ? err.message : '诊断失败',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleConnectWs = () => {
    if (wsClient) {
      wsClient.close();
      setWsClient(null);
      setWsStatus('disconnected');
      return;
    }

    try {
      setWsStatus('connecting');
      const ws = new WebSocket(wsUrl);
      ws.onopen = () => {
        setWsStatus('connected');
        setWsMessages((prev) => [`[系统] 连接到 ${wsUrl} 成功`, ...prev]);
      };
      ws.onmessage = (e) => {
        setWsMessages((prev) => [`[接收] ${e.data}`, ...prev]);
      };
      ws.onclose = () => {
        setWsStatus('disconnected');
        setWsMessages((prev) => [`[系统] 连接断开`, ...prev]);
      };
      ws.onerror = () => {
        setWsStatus('disconnected');
        setWsMessages((prev) => [`[错误] 连接出现异常`, ...prev]);
      };
      setWsClient(ws);
    } catch {
      setWsStatus('disconnected');
    }
  };

  const handleSendWs = () => {
    if (wsClient && wsClient.readyState === WebSocket.OPEN && wsInput) {
      wsClient.send(wsInput);
      setWsMessages((prev) => [`[发送] ${wsInput}`, ...prev]);
      setWsInput('');
    }
  };

  if (toolId === 'websocket') {
    return (
      <div className="flex flex-col gap-6">
        <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col sm:flex-row items-center gap-3">
          <input
            type="text"
            value={wsUrl}
            onChange={(e) => setWsUrl(e.target.value)}
            placeholder="ws:// 或 wss:// 地址"
            className="flex-1 w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border font-mono text-sm text-foreground focus:outline-none focus:border-primary"
          />
          <button
            onClick={handleConnectWs}
            className={`px-5 py-2.5 rounded-xl font-semibold text-xs transition-all ${
              wsStatus === 'connected'
                ? 'bg-rose-500 text-white hover:bg-rose-600'
                : 'bg-primary text-primary-foreground hover:bg-primary/90'
            }`}
          >
            {wsStatus === 'connected' ? '断开连接' : wsStatus === 'connecting' ? '连接中...' : '建立连接'}
          </button>
        </div>

        <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={wsInput}
              onChange={(e) => setWsInput(e.target.value)}
              placeholder="输入要发送的消息内容..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-muted/40 border border-border font-mono text-sm text-foreground focus:outline-none focus:border-primary"
            />
            <button
              onClick={handleSendWs}
              disabled={wsStatus !== 'connected'}
              className="px-4 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              发送
            </button>
          </div>

          <div className="p-4 rounded-xl bg-muted/20 border border-border font-mono text-xs max-h-80 overflow-y-auto space-y-1.5 min-h-[160px]">
            {wsMessages.length === 0 ? (
              <span className="text-muted-foreground">暂无消息记录</span>
            ) : (
              wsMessages.map((m, i) => <div key={i}>{m}</div>)
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Search Input Bar */}
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col sm:flex-row items-center gap-3">
        <input
          type="text"
          value={toolId === 'ip' ? ip : url}
          onChange={(e) => (toolId === 'ip' ? setIp(e.target.value) : setUrl(e.target.value))}
          placeholder={
            toolId === 'ip'
              ? '输入 IP / 域名，留空则查询本机公网 IP'
              : toolId === 'webstatus'
                ? '输入网址，查询 HTTP 状态码 (例如: https://example.com)'
                : '输入要诊断的网址 (例如: https://example.com)'
          }
          className="flex-1 w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border font-mono text-sm text-foreground focus:outline-none focus:border-primary"
        />
        <button
          onClick={toolId === 'ip' ? handleLookupIP : handleDiagnose}
          disabled={loading}
          className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary/90 disabled:opacity-50 transition-all shadow-sm"
        >
          {loading ? '正在诊断...' : toolId === 'webstatus' ? '查询状态码' : '立即查询'}
        </button>
      </div>

      {result && result.ok === false && (
        <div className="p-4 rounded-2xl border border-rose-500/30 bg-rose-500/10 text-sm text-rose-600 dark:text-rose-400">
          {result.message || '查询失败'}
        </div>
      )}

      {result && result.ok !== false && (
        <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between pb-3 border-b border-border/40">
            <span className="text-sm font-semibold text-foreground">
              {toolId === 'webstatus' ? 'HTTP 状态' : '诊断分析结果'}
            </span>
            <CopyButton text={JSON.stringify(result, null, 2)} label="复制结果" />
          </div>

          {toolId === 'webstatus' && result.status != null && (
            <div className="p-5 rounded-xl bg-muted/30 border border-border/40 flex flex-col gap-1">
              <span className="text-xs text-muted-foreground font-medium">状态码</span>
              <span className="text-4xl font-mono font-extrabold text-primary tracking-tight">
                HTTP {String(result.status)}
              </span>
              {result.finalUrl && (
                <span className="text-xs font-mono text-muted-foreground break-all">{String(result.finalUrl)}</span>
              )}
            </div>
          )}

          {result.isPrivate && (
            <div className="px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-700 dark:text-amber-400">
              该地址为私网或保留地址，没有公网归属地。
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {Object.entries(result)
              .filter(([k]) => k !== 'ok' && k !== 'message')
              .map(([k, v]) => (
                <div key={k} className="p-4 rounded-xl bg-muted/30 border border-border/40 flex flex-col gap-1">
                  <span className="text-xs text-muted-foreground font-medium">{IP_LABELS[k] || k}</span>
                  <span className="text-sm font-bold font-mono text-foreground break-all">
                    {typeof v === 'boolean' ? (v ? '是' : '否') : String(v ?? '—')}
                  </span>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}

const IP_LABELS: Record<string, string> = {
  ip: 'IP 地址',
  version: '协议版本',
  isPrivate: '私网地址',
  country: '国家/地区',
  province: '省份',
  city: '城市',
  isp: '运营商',
  countryCode: '国家代码',
  timezone: '时区',
  lat: '纬度',
  lon: '经度',
  asn: 'ASN',
  source: '数据源',
  resolvedFrom: '解析自域名',
  queriedAt: '查询时间',
  queried: '查询对象',
  status: 'HTTP 状态',
  title: '标题',
  titleLength: '标题长度',
  description: 'Description',
  descriptionLength: '描述长度',
  keywords: 'Keywords',
  canonical: 'Canonical',
  ogTitle: 'OG Title',
  ogDescription: 'OG Description',
  h1: 'H1',
  contentType: 'Content-Type',
  server: 'Server',
  contentLengthBytes: '响应体积',
  finalUrl: '最终 URL',
  url: '请求 URL',
};
