'use client';

import React, { useState } from 'react';
import { CopyButton } from '../shared/CopyButton';
import { Shuffle, Sparkles, Dice6 } from 'lucide-react';

export function RandomGenerator() {
  const [min, setMin] = useState<number>(1);
  const [max, setMax] = useState<number>(100);
  const [count, setCount] = useState<number>(5);
  const [allowDup, setAllowDup] = useState<boolean>(false);
  const [listInput, setListInput] = useState<string>('苹果\n香蕉\n西瓜\n葡萄\n草莓\n橙子');
  const [luckyResult, setLuckyResult] = useState<string>('');
  const [results, setResults] = useState<number[]>([]);

  const handleGenNumbers = () => {
    if (min >= max) return;
    const generated: number[] = [];
    const pool = Array.from({ length: max - min + 1 }, (_, i) => min + i);

    if (!allowDup && count <= pool.length) {
      for (let i = 0; i < count; i++) {
        const randIdx = Math.floor(Math.random() * pool.length);
        generated.push(pool.splice(randIdx, 1)[0]);
      }
    } else {
      for (let i = 0; i < count; i++) {
        generated.push(Math.floor(Math.random() * (max - min + 1)) + min);
      }
    }
    setResults(generated);
  };

  const handlePickLucky = () => {
    const items = listInput.split('\n').map((i) => i.trim()).filter(Boolean);
    if (items.length === 0) return;
    const picked = items[Math.floor(Math.random() * items.length)];
    setLuckyResult(picked);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Random Number Generator Card */}
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-2 font-semibold text-sm text-foreground">
          <Dice6 className="w-4 h-4 text-primary" />
          <span>随机数字生成器</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-center">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-muted-foreground">最小值 (Min)</label>
            <input
              type="number"
              value={min}
              onChange={(e) => setMin(Number(e.target.value))}
              className="px-3.5 py-2 rounded-xl bg-muted/40 border border-border font-mono text-sm"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-muted-foreground">最大值 (Max)</label>
            <input
              type="number"
              value={max}
              onChange={(e) => setMax(Number(e.target.value))}
              className="px-3.5 py-2 rounded-xl bg-muted/40 border border-border font-mono text-sm"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-muted-foreground">生成数量</label>
            <input
              type="number"
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="px-3.5 py-2 rounded-xl bg-muted/40 border border-border font-mono text-sm"
            />
          </div>

          <button
            onClick={handleGenNumbers}
            className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary/90 transition-all self-end"
          >
            <Shuffle className="w-4 h-4" />
            <span>立即生成</span>
          </button>
        </div>

        {results.length > 0 && (
          <div className="p-4 rounded-xl bg-muted/30 border border-border/40 flex items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {results.map((r, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 rounded-lg bg-card border border-border font-mono font-bold text-primary shadow-sm text-sm"
                >
                  {r}
                </span>
              ))}
            </div>
            <CopyButton text={results.join(', ')} />
          </div>
        )}
      </div>

      {/* Lucky Draw / Random Picker Card */}
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-3">
          <label className="text-xs font-semibold text-foreground">随机名单 / 抽奖奖品列表 (每行一项)</label>
          <textarea
            value={listInput}
            onChange={(e) => setListInput(e.target.value)}
            className="p-3 rounded-xl bg-muted/40 border border-border text-xs text-foreground focus:outline-none min-h-[140px] resize-none"
          />
          <button
            onClick={handlePickLucky}
            className="py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary/90 transition-all"
          >
            开始随机抽取
          </button>
        </div>

        <div className="flex flex-col items-center justify-center p-6 rounded-xl bg-muted/20 border border-border/60 text-center gap-2">
          <span className="text-xs text-muted-foreground">随机抽取结果</span>
          <span className="text-2xl sm:text-3xl font-extrabold text-primary">
            {luckyResult || '等待抽取'}
          </span>
        </div>
      </div>
    </div>
  );
}
