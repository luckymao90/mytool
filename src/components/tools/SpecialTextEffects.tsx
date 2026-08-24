'use client';

import React, { useState } from 'react';
import { CopyButton } from '../shared/CopyButton';
import { Sparkles, Wand2 } from 'lucide-react';

export function SpecialTextEffects() {
  const [text, setText] = useState('DevTools 现代开发者全能工具箱');

  // Text generators
  const strikethrough = text.split('').map((c) => c + '\u0336').join('');
  const underline = text.split('').map((c) => c + '\u0332').join('');
  const circled = text
    .split('')
    .map((c) => {
      const code = c.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(0x24b6 + code - 65);
      if (code >= 97 && code <= 122) return String.fromCodePoint(0x24d0 + code - 97);
      if (code >= 49 && code <= 57) return String.fromCodePoint(0x2460 + code - 49);
      return c;
    })
    .join('');
  const squared = text
    .split('')
    .map((c) => {
      const code = c.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(0x1f130 + code - 65);
      if (code >= 97 && code <= 122) return String.fromCodePoint(0x1f130 + code - 97);
      return c;
    })
    .join('');
  const reversed = text.split('').reverse().join('');
  const vaporwave = text.split('').join(' ');

  const martianMap: Record<string, string> = {
    我: '涐', 你: '伱', 他: '彵', 她: '咜', 的: 'の', 是: '寔', 喜欢: '囍歡',
    爱: '噯', 不: '卟', 在: '恠', 有: '冇', 没: '莈', 好: '恏',
  };
  let martian = text;
  Object.entries(martianMap).forEach(([k, v]) => {
    martian = martian.replaceAll(k, v);
  });

  const effects = [
    { name: '火星文 / 繁体个性转换', result: martian },
    { name: '删除线效果 (Strike-through)', result: strikethrough },
    { name: '下划线效果 (Underline)', result: underline },
    { name: '圆圈字符 (Circled Letters/Numbers)', result: circled },
    { name: '方框字符 (Squared)', result: squared },
    { name: '文本倒序翻转 (Reversed)', result: reversed },
    { name: '蒸汽波空格间距 (Vaporwave)', result: vaporwave },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Input Box */}
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col gap-3">
        <label className="text-xs font-semibold text-foreground">输入需要生成特效的原始文本</label>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="输入任意文字..."
          className="w-full px-4 py-3 rounded-xl bg-muted/40 border border-border text-base text-foreground focus:outline-none focus:border-primary font-medium"
        />
      </div>

      {/* Effects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {effects.map((item, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-muted-foreground">{item.name}</span>
              <CopyButton text={item.result} />
            </div>
            <div className="p-3.5 rounded-xl bg-muted/30 font-mono text-sm text-foreground break-all">
              {item.result}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
