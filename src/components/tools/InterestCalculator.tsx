'use client';

import React, { useState, useMemo } from 'react';
import { Calculator, Percent } from 'lucide-react';
import { CopyButton } from '../shared/CopyButton';

export function InterestCalculator() {
  const [loanAmount, setLoanAmount] = useState<number>(100); // in 万 (10,000 RMB)
  const [rate, setRate] = useState<number>(3.5); // annual rate %
  const [years, setYears] = useState<number>(30); // loan term
  const [repayType, setRepayType] = useState<'equal_payment' | 'equal_principal'>('equal_payment');

  const { monthlyPay, totalInterest, totalRepay, schedule } = useMemo(() => {
    const totalPrincipal = loanAmount * 10000;
    const totalMonths = years * 12;
    const monthlyRate = rate / 100 / 12;

    if (repayType === 'equal_payment') {
      // 等额本息
      const mPay =
        (totalPrincipal * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1);
      const tRepay = mPay * totalMonths;
      const tInterest = tRepay - totalPrincipal;

      return {
        monthlyPay: mPay.toFixed(2),
        totalInterest: (tInterest / 10000).toFixed(2),
        totalRepay: (tRepay / 10000).toFixed(2),
        schedule: [],
      };
    } else {
      // 等额本金
      const monthlyPrincipal = totalPrincipal / totalMonths;
      const firstMonthInterest = totalPrincipal * monthlyRate;
      const firstMonthPay = monthlyPrincipal + firstMonthInterest;
      const tInterest = ((totalMonths + 1) * totalPrincipal * monthlyRate) / 2;
      const tRepay = totalPrincipal + tInterest;

      return {
        monthlyPay: `首月 ¥${firstMonthPay.toFixed(2)} (逐月递减)`,
        totalInterest: (tInterest / 10000).toFixed(2),
        totalRepay: (tRepay / 10000).toFixed(2),
        schedule: [],
      };
    }
  }, [loanAmount, rate, years, repayType]);

  return (
    <div className="flex flex-col gap-6">
      {/* Inputs Form */}
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold text-foreground">贷款本金 (万元)</label>
          <input
            type="number"
            value={loanAmount}
            onChange={(e) => setLoanAmount(Number(e.target.value) || 0)}
            className="w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border font-mono text-sm text-foreground focus:outline-none focus:border-primary"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold text-foreground">年利率 (%)</label>
          <input
            type="number"
            step="0.01"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value) || 0)}
            className="w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border font-mono text-sm text-foreground focus:outline-none focus:border-primary"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold text-foreground">贷款期限 (年)</label>
          <select
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border font-mono text-sm text-foreground focus:outline-none focus:border-primary"
          >
            {[5, 10, 15, 20, 25, 30].map((y) => (
              <option key={y} value={y}>
                {y} 年 ({y * 12} 期)
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold text-foreground">还款方式</label>
          <div className="flex gap-1 bg-muted p-1 rounded-xl">
            <button
              onClick={() => setRepayType('equal_payment')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                repayType === 'equal_payment'
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              等额本息
            </button>
            <button
              onClick={() => setRepayType('equal_principal')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                repayType === 'equal_principal'
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              等额本金
            </button>
          </div>
        </div>
      </div>

      {/* Result Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-card border border-border flex flex-col gap-1">
          <span className="text-xs text-muted-foreground font-medium">月供金额</span>
          <span className="text-xl font-bold font-mono text-primary truncate">
            {repayType === 'equal_payment' ? `¥${monthlyPay} /月` : monthlyPay}
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-card border border-border flex flex-col gap-1">
          <span className="text-xs text-muted-foreground font-medium">总支付利息</span>
          <span className="text-xl font-bold font-mono text-rose-500 truncate">
            {totalInterest} 万元
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-card border border-border flex flex-col gap-1">
          <span className="text-xs text-muted-foreground font-medium">本息还款合计</span>
          <span className="text-xl font-bold font-mono text-emerald-500 truncate">
            {totalRepay} 万元
          </span>
        </div>
      </div>
    </div>
  );
}
