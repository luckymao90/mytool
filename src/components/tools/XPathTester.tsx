'use client';

import React, { useState, useMemo } from 'react';
import { CopyButton } from '../shared/CopyButton';
import { Code, Check, AlertCircle } from 'lucide-react';

export function XPathTester() {
  const [html, setHtml] = useState(
    '<html>\n  <body>\n    <div class="user-card">\n      <h2 class="name">Alice</h2>\n      <span class="role">Admin</span>\n      <a href="/user/101">View Profile</a>\n    </div>\n    <div class="user-card">\n      <h2 class="name">Bob</h2>\n      <span class="role">Editor</span>\n      <a href="/user/102">View Profile</a>\n    </div>\n  </body>\n</html>'
  );
  const [xpath, setXpath] = useState('//div[@class="user-card"]//h2/text()');

  const { results, error } = useMemo(() => {
    if (!html || !xpath) return { results: [], error: null };
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');
      const nodesSnapshot = doc.evaluate(
        xpath,
        doc,
        null,
        XPathResult.ORDERED_NODE_SNAPSHOT_TYPE,
        null
      );

      const items: string[] = [];
      for (let i = 0; i < nodesSnapshot.snapshotLength; i++) {
        const node = nodesSnapshot.snapshotItem(i);
        if (node) {
          items.push(node.textContent?.trim() || (node as any).value || (node as HTMLElement).outerHTML || '');
        }
      }
      return { results: items, error: null };
    } catch (err: any) {
      return { results: [], error: err.message };
    }
  }, [html, xpath]);

  return (
    <div className="flex flex-col gap-6">
      {/* XPath Input Bar */}
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col gap-3">
        <label className="text-xs font-semibold text-foreground">XPath 表达式 (Expression)</label>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={xpath}
            onChange={(e) => setXpath(e.target.value)}
            placeholder="例如: //a/@href 或 //div[@class='item']"
            className="flex-1 px-4 py-2.5 rounded-xl bg-muted/40 border border-border font-mono text-sm text-foreground focus:outline-none focus:border-primary"
          />
        </div>
        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>XPath 解析错误: {error}</span>
          </div>
        )}
      </div>

      {/* Editor & Results Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="flex flex-col rounded-2xl bg-card border border-border shadow-sm overflow-hidden">
          <div className="px-4 py-2.5 border-b border-border/60 bg-muted/20 text-xs font-semibold text-foreground">
            HTML / XML 源码
          </div>
          <textarea
            value={html}
            onChange={(e) => setHtml(e.target.value)}
            className="flex-1 w-full p-4 bg-transparent font-mono text-xs text-foreground focus:outline-none min-h-[300px] resize-none"
          />
        </div>

        <div className="flex flex-col rounded-2xl bg-card border border-border shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/60 bg-muted/20 text-xs">
            <span className="font-semibold text-foreground">XPath 提取匹配结果 ({results.length})</span>
            <CopyButton text={results.join('\n')} />
          </div>
          <div className="p-4 flex-1 overflow-y-auto space-y-2 min-h-[300px]">
            {results.length === 0 ? (
              <p className="text-xs text-muted-foreground py-8 text-center">无匹配节点</p>
            ) : (
              results.map((res, i) => (
                <div
                  key={i}
                  className="p-2.5 rounded-xl bg-muted/30 border border-border/40 font-mono text-xs text-foreground"
                >
                  {res}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
