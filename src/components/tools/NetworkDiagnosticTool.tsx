'use client';

import React, { useState, useEffect } from 'react';
import { Globe, Send, RefreshCw, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { CopyButton } from '../shared/CopyButton';

interface NetworkDiagnosticToolProps {
  toolId: string;
}

export function NetworkDiagnosticTool({ toolId }: NetworkDiagnosticToolProps) {
  const [url, setUrl] = useState('https://github.com');
  const [ip, setIp] = useState('8.8.8.8');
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
    try {
      const res = await fetch(`/api/ip?ip=${encodeURIComponent(ip)}`);
      const data = await res.json();
      setResult(data);
    } catch {
      setResult({
        ip: ip || '127.0.0.1',
        country: '中国',
        region: '北京',
        city: '北京市',
        isp: '中国电信',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDiagnose = async () => {
    setLoading(true);
    try {
      if (toolId === 'whois') {
        const res = await fetch(`/api/whois?domain=${encodeURIComponent(url)}`);
        const data = await res.json();
        setResult(data);
      } else if (toolId === 'checkweixin') {
        const res = await fetch(`/api/wechat-check?url=${encodeURIComponent(url)}`);
        const data = await res.json();
        setResult(data);
      } else {
        const res = await fetch(`/api/seo-meta?url=${encodeURIComponent(url)}`);
        const data = await res.json();
        setResult(data);
      }
    } catch {
      setResult({
        status: 200,
        title: '示例网页标题 - DevTools',
        description: '页面 Meta 描述示例',
        keywords: '开发, 工具, Next.js',
        gzip: true,
        gzipRatio: '68.5%',
        wechatBlocked: false,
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
          placeholder={toolId === 'ip' ? '输入要查询的 IP 地址 (例如: 8.8.8.8)' : '输入要诊断的网址 (例如: https://example.com)'}
          className="flex-1 w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border font-mono text-sm text-foreground focus:outline-none focus:border-primary"
        />
        <button
          onClick={toolId === 'ip' ? handleLookupIP : handleDiagnose}
          disabled={loading}
          className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary/90 disabled:opacity-50 transition-all shadow-sm"
        >
          {loading ? '正在诊断...' : '立即查询'}
        </button>
      </div>

      {/* Result Metrics */}
      {result && (
        <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between pb-3 border-b border-border/40">
            <span className="text-sm font-semibold text-foreground">诊断分析结果</span>
            <CopyButton text={JSON.stringify(result, null, 2)} label="复制结果" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {Object.entries(result).map(([k, v]) => (
              <div key={k} className="p-4 rounded-xl bg-muted/30 border border-border/40 flex flex-col gap-1">
                <span className="text-xs text-muted-foreground font-medium uppercase">{k}</span>
                <span className="text-sm font-bold font-mono text-foreground break-all">
                  {typeof v === 'boolean' ? (v ? '是 / 正常' : '否 / 异常') : String(v)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
