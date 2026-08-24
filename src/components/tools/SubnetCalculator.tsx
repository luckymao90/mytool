'use client';

import React, { useState } from 'react';
import { Network, Calculator } from 'lucide-react';
import { CopyButton } from '../shared/CopyButton';

export function SubnetCalculator() {
  const [ip, setIp] = useState('192.168.1.100');
  const [cidr, setCidr] = useState(24);

  // Compute Subnet details
  const computeSubnet = () => {
    try {
      const ipParts = ip.split('.').map((p) => parseInt(p, 10));
      if (ipParts.length !== 4 || ipParts.some((p) => isNaN(p) || p < 0 || p > 255)) {
        return null;
      }

      const ipNum = ((ipParts[0] << 24) | (ipParts[1] << 16) | (ipParts[2] << 8) | ipParts[3]) >>> 0;
      const maskNum = (0xffffffff << (32 - cidr)) >>> 0;
      const wildcardNum = (~maskNum) >>> 0;

      const networkNum = (ipNum & maskNum) >>> 0;
      const broadcastNum = (networkNum | wildcardNum) >>> 0;

      const firstHostNum = cidr === 31 || cidr === 32 ? networkNum : (networkNum + 1) >>> 0;
      const lastHostNum = cidr === 31 || cidr === 32 ? broadcastNum : (broadcastNum - 1) >>> 0;
      const totalHosts = Math.pow(2, 32 - cidr);
      const usableHosts = cidr >= 31 ? totalHosts : Math.max(0, totalHosts - 2);

      const numToIp = (n: number) => [
        (n >>> 24) & 255,
        (n >>> 16) & 255,
        (n >>> 8) & 255,
        n & 255,
      ].join('.');

      return {
        ip,
        cidr: `/${cidr}`,
        netmask: numToIp(maskNum),
        wildcard: numToIp(wildcardNum),
        network: numToIp(networkNum),
        broadcast: numToIp(broadcastNum),
        hostRange: `${numToIp(firstHostNum)} - ${numToIp(lastHostNum)}`,
        usableHosts: usableHosts.toLocaleString(),
        totalHosts: totalHosts.toLocaleString(),
      };
    } catch {
      return null;
    }
  };

  const result = computeSubnet();

  return (
    <div className="flex flex-col gap-6">
      {/* Input Parameters */}
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold text-foreground">IP 地址 (IPv4)</label>
          <input
            type="text"
            value={ip}
            onChange={(e) => setIp(e.target.value)}
            placeholder="例如: 192.168.1.1"
            className="w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border font-mono text-sm text-foreground focus:outline-none focus:border-primary"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold text-foreground">子网掩码位数 (CIDR): /{cidr}</label>
          <select
            value={cidr}
            onChange={(e) => setCidr(Number(e.target.value))}
            className="w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border font-mono text-sm text-foreground focus:outline-none focus:border-primary"
          >
            {Array.from({ length: 32 }, (_, i) => i + 1).map((c) => (
              <option key={c} value={c}>
                /{c} (可用主机: {Math.max(0, Math.pow(2, 32 - c) - (c >= 31 ? 0 : 2)).toLocaleString()})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Result Metrics Grid */}
      {result && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-card border border-border flex flex-col gap-1">
            <span className="text-xs text-muted-foreground font-medium">子网掩码 (Netmask)</span>
            <span className="text-lg font-bold font-mono text-primary">{result.netmask}</span>
          </div>
          <div className="p-4 rounded-xl bg-card border border-border flex flex-col gap-1">
            <span className="text-xs text-muted-foreground font-medium">网络地址 (Network IP)</span>
            <span className="text-lg font-bold font-mono text-foreground">{result.network}</span>
          </div>
          <div className="p-4 rounded-xl bg-card border border-border flex flex-col gap-1">
            <span className="text-xs text-muted-foreground font-medium">广播地址 (Broadcast IP)</span>
            <span className="text-lg font-bold font-mono text-foreground">{result.broadcast}</span>
          </div>
          <div className="p-4 rounded-xl bg-card border border-border flex flex-col gap-1">
            <span className="text-xs text-muted-foreground font-medium">可用主机范围 (Host Range)</span>
            <span className="text-sm font-bold font-mono text-foreground">{result.hostRange}</span>
          </div>
          <div className="p-4 rounded-xl bg-card border border-border flex flex-col gap-1">
            <span className="text-xs text-muted-foreground font-medium">可用主机数量</span>
            <span className="text-lg font-bold font-mono text-emerald-500">{result.usableHosts} 台</span>
          </div>
          <div className="p-4 rounded-xl bg-card border border-border flex flex-col gap-1">
            <span className="text-xs text-muted-foreground font-medium">反掩码 (Wildcard)</span>
            <span className="text-lg font-bold font-mono text-foreground">{result.wildcard}</span>
          </div>
        </div>
      )}
    </div>
  );
}
