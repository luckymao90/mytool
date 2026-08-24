'use client';

import React, { useState, useEffect } from 'react';
import { Clock, Play, Pause, RotateCcw, Flag } from 'lucide-react';

export function WorldTimeClock() {
  const [time, setTime] = useState(new Date());

  // Stopwatch state
  const [swTime, setSwTime] = useState(0);
  const [swRunning, setSwRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let interval: any;
    if (swRunning) {
      interval = setInterval(() => setSwTime((prev) => prev + 10), 10);
    }
    return () => clearInterval(interval);
  }, [swRunning]);

  const worldCities = [
    { name: '北京 (Beijing)', zone: 'Asia/Shanghai', offset: 'UTC+8' },
    { name: '东京 (Tokyo)', zone: 'Asia/Tokyo', offset: 'UTC+9' },
    { name: '伦敦 (London)', zone: 'Europe/London', offset: 'UTC+0' },
    { name: '巴黎 (Paris)', zone: 'Europe/Paris', offset: 'UTC+1' },
    { name: '纽约 (New York)', zone: 'America/New_York', offset: 'UTC-5' },
    { name: '旧金山 (San Francisco)', zone: 'America/Los_Angeles', offset: 'UTC-8' },
    { name: '悉尼 (Sydney)', zone: 'Australia/Sydney', offset: 'UTC+11' },
    { name: '迪拜 (Dubai)', zone: 'Asia/Dubai', offset: 'UTC+4' },
  ];

  const formatStopwatch = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(centiseconds).padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Big Master Clock Header */}
      <div className="p-8 rounded-2xl bg-card border border-border shadow-sm flex flex-col items-center justify-center text-center gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          当前标准北京时间 (UTC+8)
        </span>
        <span className="text-4xl sm:text-6xl font-mono font-extrabold tracking-tight text-primary drop-shadow">
          {time.toLocaleTimeString('zh-CN', { timeZone: 'Asia/Shanghai' })}
        </span>
        <span className="text-xs text-muted-foreground font-mono">
          {time.toLocaleDateString('zh-CN', { timeZone: 'Asia/Shanghai', weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </span>
      </div>

      {/* World Timezone Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {worldCities.map((city) => (
          <div
            key={city.name}
            className="p-4 rounded-2xl bg-card border border-border flex flex-col gap-1 shadow-sm"
          >
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">{city.name}</span>
              <span className="font-mono">{city.offset}</span>
            </div>
            <span className="text-xl font-bold font-mono text-primary mt-1">
              {time.toLocaleTimeString('zh-CN', { timeZone: city.zone, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </span>
            <span className="text-[11px] text-muted-foreground">
              {time.toLocaleDateString('zh-CN', { timeZone: city.zone, month: 'numeric', day: 'numeric', weekday: 'short' })}
            </span>
          </div>
        ))}
      </div>

      {/* Interactive Stopwatch */}
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col items-center gap-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Clock className="w-4 h-4 text-primary" />
          <span>高精度在线毫秒秒表</span>
        </div>

        <span className="text-3xl sm:text-5xl font-mono font-bold text-foreground">
          {formatStopwatch(swTime)}
        </span>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setSwRunning(!swRunning)}
            className={`flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-semibold transition-all ${
              swRunning ? 'bg-amber-500 text-white' : 'bg-primary text-primary-foreground'
            }`}
          >
            {swRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{swRunning ? '暂停' : '开始计时'}</span>
          </button>

          <button
            onClick={() => {
              if (swTime > 0) setLaps([swTime, ...laps]);
            }}
            disabled={!swRunning}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium bg-card border border-border hover:bg-muted text-foreground disabled:opacity-40"
          >
            <Flag className="w-3.5 h-3.5" />
            <span>计次 (Lap)</span>
          </button>

          <button
            onClick={() => {
              setSwRunning(false);
              setSwTime(0);
              setLaps([]);
            }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium text-rose-500 hover:bg-rose-500/10 border border-border/40"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>复位</span>
          </button>
        </div>

        {laps.length > 0 && (
          <div className="w-full max-w-md flex flex-col gap-1.5 pt-3 border-t border-border/40">
            {laps.map((lap, i) => (
              <div key={i} className="flex justify-between text-xs font-mono p-2 rounded-lg bg-muted/20">
                <span className="text-muted-foreground">计次 #{laps.length - i}</span>
                <span className="font-semibold text-foreground">{formatStopwatch(lap)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
