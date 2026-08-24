'use client';

import React, { useState } from 'react';
import { Delete, Trash2, Equal, History } from 'lucide-react';

export function ScientificCalculator() {
  const [display, setDisplay] = useState('0');
  const [historyList, setHistoryList] = useState<string[]>([]);

  const handleButtonClick = (val: string) => {
    if (val === 'C') {
      setDisplay('0');
    } else if (val === 'DEL') {
      setDisplay((prev) => (prev.length > 1 ? prev.slice(0, -1) : '0'));
    } else if (val === '=') {
      try {
        // Safe evaluation
        const sanitized = display
          .replace(/sin\(/g, 'Math.sin(')
          .replace(/cos\(/g, 'Math.cos(')
          .replace(/tan\(/g, 'Math.tan(')
          .replace(/sqrt\(/g, 'Math.sqrt(')
          .replace(/log\(/g, 'Math.log10(')
          .replace(/ln\(/g, 'Math.log(')
          .replace(/π/g, 'Math.PI')
          .replace(/e/g, 'Math.E')
          .replace(/\^/g, '**')
          .replace(/×/g, '*')
          .replace(/÷/g, '/');

        const result = Function(`'use strict'; return (${sanitized})`)();
        const formatted = String(Number(result.toFixed(8)));
        setHistoryList((prev) => [`${display} = ${formatted}`, ...prev].slice(0, 8));
        setDisplay(formatted);
      } catch {
        setDisplay('Error');
      }
    } else {
      setDisplay((prev) => (prev === '0' || prev === 'Error' ? val : prev + val));
    }
  };

  const buttons = [
    ['sin(', 'cos(', 'tan(', 'C', 'DEL'],
    ['sqrt(', 'log(', 'ln(', '(', ')'],
    ['7', '8', '9', '÷', '^'],
    ['4', '5', '6', '×', 'π'],
    ['1', '2', '3', '-', 'e'],
    ['0', '.', '%', '+', '='],
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Calculator Body */}
      <div className="md:col-span-2 p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col gap-4">
        {/* Screen */}
        <div className="p-4 rounded-xl bg-muted/40 border border-border/60 flex flex-col items-end justify-center min-h-[80px]">
          <span className="text-2xl sm:text-3xl font-mono font-bold text-foreground break-all">
            {display}
          </span>
        </div>

        {/* Buttons Grid */}
        <div className="grid grid-cols-5 gap-2">
          {buttons.flat().map((btn, i) => {
            const isAction = ['C', 'DEL'].includes(btn);
            const isEqual = btn === '=';
            const isOp = ['+', '-', '×', '÷', '^', '(', ')'].includes(btn);
            return (
              <button
                key={i}
                type="button"
                onClick={() => handleButtonClick(btn)}
                className={`py-3.5 sm:py-4 rounded-xl font-mono text-sm sm:text-base font-semibold border transition-all active:scale-95 ${
                  isEqual
                    ? 'bg-primary text-primary-foreground border-primary shadow-sm hover:bg-primary/90'
                    : isAction
                    ? 'bg-rose-500/10 text-rose-500 border-rose-500/20 hover:bg-rose-500/20'
                    : isOp
                    ? 'bg-muted text-primary border-border/80 hover:bg-muted/80'
                    : 'bg-card text-foreground border-border hover:bg-muted'
                }`}
              >
                {btn}
              </button>
            );
          })}
        </div>
      </div>

      {/* History Sidebar */}
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col gap-3">
        <div className="flex items-center justify-between pb-2 border-b border-border/40">
          <div className="flex items-center gap-1.5 font-semibold text-xs text-foreground">
            <History className="w-3.5 h-3.5 text-primary" />
            <span>计算历史记录</span>
          </div>
          {historyList.length > 0 && (
            <button
              onClick={() => setHistoryList([])}
              className="text-[11px] text-muted-foreground hover:text-rose-500"
            >
              清空
            </button>
          )}
        </div>

        {historyList.length === 0 ? (
          <p className="text-xs text-muted-foreground py-8 text-center">暂无计算历史</p>
        ) : (
          <div className="flex flex-col gap-2">
            {historyList.map((h, idx) => (
              <div
                key={idx}
                className="p-2.5 rounded-lg bg-muted/30 border border-border/40 font-mono text-xs text-foreground/90"
              >
                {h}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
