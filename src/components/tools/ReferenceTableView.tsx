'use client';

import React, { useState, useMemo } from 'react';
import { REFERENCE_DATASETS } from '@/lib/engines/reference-data';
import { Search, Copy } from 'lucide-react';
import { CopyButton } from '../shared/CopyButton';

interface ReferenceTableViewProps {
  toolId: string;
}

export function ReferenceTableView({ toolId }: ReferenceTableViewProps) {
  const dataset = REFERENCE_DATASETS[toolId] || REFERENCE_DATASETS.pagecode;
  const [query, setQuery] = useState('');

  const filteredData = useMemo(() => {
    if (!query.trim()) return dataset.data;
    const q = query.toLowerCase().trim();
    return dataset.data.filter((row) =>
      Object.values(row).some((val) => String(val).toLowerCase().includes(q))
    );
  }, [dataset, query]);

  return (
    <div className="flex flex-col gap-4">
      {/* Search Filter Header */}
      <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-card border border-border shadow-sm">
        <div className="flex items-center gap-3 flex-1 max-w-md">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索表格内容..."
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
        </div>
        <span className="text-xs text-muted-foreground font-mono">
          共 {filteredData.length} 条记录
        </span>
      </div>

      {/* Table Box */}
      <div className="rounded-2xl bg-card border border-border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-muted/40 border-b border-border text-muted-foreground font-semibold">
              <tr>
                {dataset.columns.map((col) => (
                  <th key={col.key} className="px-4 py-3">
                    {col.label}
                  </th>
                ))}
                <th className="px-4 py-3 text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {filteredData.length === 0 ? (
                <tr>
                  <td
                    colSpan={dataset.columns.length + 1}
                    className="px-4 py-10 text-center text-muted-foreground"
                  >
                    没有匹配的数据
                  </td>
                </tr>
              ) : (
                filteredData.map((row, idx) => (
                  <tr key={idx} className="hover:bg-muted/20 transition-colors">
                    {dataset.columns.map((col) => (
                      <td key={col.key} className="px-4 py-3 font-mono">
                        {row[col.key]}
                      </td>
                    ))}
                    <td className="px-4 py-3 text-right">
                      <CopyButton
                        text={Object.values(row).join(' - ')}
                        label="复制"
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
