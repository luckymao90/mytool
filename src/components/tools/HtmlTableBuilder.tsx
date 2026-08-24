'use client';

import React, { useState, useMemo } from 'react';
import { CopyButton } from '../shared/CopyButton';
import { Table, Plus, Trash2, Sparkles } from 'lucide-react';

export function HtmlTableBuilder() {
  const [headers, setHeaders] = useState<string[]>(['产品名称', '价格 (元)', '库存', '状态']);
  const [rows, setRows] = useState<string[][]>([
    ['Next.js 实战指南', '89.00', '120', '热销中'],
    ['TypeScript 全解', '99.00', '50', '有现货'],
    ['Tailwind CSS 设计', '69.00', '0', '已售罄'],
  ]);
  const [csvInput, setCsvInput] = useState('');

  const htmlCode = useMemo(() => {
    return `<table border="1" cellpadding="8" cellspacing="0" style="border-collapse: collapse; width: 100%;">
  <thead>
    <tr style="background-color: #f3f4f6;">
${headers.map((h) => `      <th style="padding: 8px 12px; text-align: left;">${h}</th>`).join('\n')}
    </tr>
  </thead>
  <tbody>
${rows
  .map(
    (row) => `    <tr>
${row.map((cell) => `      <td style="padding: 8px 12px;">${cell}</td>`).join('\n')}
    </tr>`
  )
  .join('\n')}
  </tbody>
</table>`;
  }, [headers, rows]);

  const handleAddRow = () => {
    setRows([...rows, new Array(headers.length).fill('')]);
  };

  const handleAddCol = () => {
    setHeaders([...headers, `列 ${headers.length + 1}`]);
    setRows(rows.map((r) => [...r, '']));
  };

  const handleImportCsv = () => {
    if (!csvInput.trim()) return;
    const lines = csvInput.trim().split('\n');
    if (lines.length === 0) return;
    const newHeaders = lines[0].split(',').map((h) => h.trim());
    const newRows = lines.slice(1).map((line) => line.split(',').map((c) => c.trim()));
    setHeaders(newHeaders);
    setRows(newRows);
    setCsvInput('');
  };

  return (
    <div className="flex flex-col gap-6">
      {/* CSV Quick Import */}
      <div className="p-4 rounded-2xl bg-card border border-border shadow-sm flex flex-col sm:flex-row items-center gap-3">
        <input
          type="text"
          value={csvInput}
          onChange={(e) => setCsvInput(e.target.value)}
          placeholder="粘贴 CSV 逗号分隔文本快速导入 (例如: 姓名,年龄,城市 \n 张三,25,北京)"
          className="flex-1 w-full px-3.5 py-2 rounded-xl bg-muted/40 border border-border text-xs text-foreground focus:outline-none focus:border-primary"
        />
        <button
          onClick={handleImportCsv}
          className="px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary/90 transition-all shrink-0"
        >
          从 CSV 导入表格
        </button>
      </div>

      {/* Visual Table Editor */}
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col gap-4">
        <div className="flex items-center justify-between pb-3 border-b border-border/40">
          <div className="flex items-center gap-2 font-semibold text-sm">
            <Table className="w-4 h-4 text-primary" />
            <span>在线可视化 HTML 表格设计器</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleAddCol}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-muted hover:bg-muted/80 text-foreground transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>添加列</span>
            </button>
            <button
              onClick={handleAddRow}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-muted hover:bg-muted/80 text-foreground transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>添加行</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-muted/40">
                {headers.map((h, i) => (
                  <th key={i} className="p-2 border border-border/60">
                    <input
                      type="text"
                      value={h}
                      onChange={(e) => {
                        const copy = [...headers];
                        copy[i] = e.target.value;
                        setHeaders(copy);
                      }}
                      className="w-full bg-transparent font-bold text-center focus:outline-none"
                    />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="p-2 border border-border/60">
                      <input
                        type="text"
                        value={cell}
                        onChange={(e) => {
                          const copy = [...rows];
                          copy[rIdx][cIdx] = e.target.value;
                          setRows(copy);
                        }}
                        className="w-full bg-transparent text-center focus:outline-none"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Generated HTML Code */}
      <div className="flex flex-col rounded-2xl bg-card border border-border shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/60 bg-muted/20 text-xs">
          <span className="font-semibold text-foreground">导出的 HTML Table 代码</span>
          <CopyButton text={htmlCode} />
        </div>
        <textarea
          readOnly
          value={htmlCode}
          className="flex-1 w-full p-4 bg-muted/10 font-mono text-xs text-foreground focus:outline-none min-h-[160px] resize-none"
        />
      </div>
    </div>
  );
}
