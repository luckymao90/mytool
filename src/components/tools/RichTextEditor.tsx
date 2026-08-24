'use client';

import React, { useState, useRef } from 'react';
import { CopyButton } from '../shared/CopyButton';
import { Bold, Italic, List, ListOrdered, Heading1, Heading2, Link2, Quote, Code } from 'lucide-react';

export function RichTextEditor() {
  const editorRef = useRef<HTMLDivElement>(null);
  const [htmlContent, setHtmlContent] = useState('<h2>欢迎使用 DevTools 在线富文本编辑器</h2><p>支持即时所见即所得排版、加粗、斜体、标题与列表，并可一键导出标准 HTML 代码。</p>');

  const format = (command: string, value: string = '') => {
    document.execCommand(command, false, value);
    if (editorRef.current) {
      setHtmlContent(editorRef.current.innerHTML);
    }
  };

  const handleInput = () => {
    if (editorRef.current) {
      setHtmlContent(editorRef.current.innerHTML);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Editor Main Container */}
      <div className="flex flex-col rounded-2xl bg-card border border-border shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-1 p-2.5 border-b border-border/60 bg-muted/20">
          <button
            type="button"
            onClick={() => format('bold')}
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
            title="加粗 (Bold)"
          >
            <Bold className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => format('italic')}
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
            title="斜体 (Italic)"
          >
            <Italic className="w-4 h-4" />
          </button>
          <div className="w-[1px] h-4 bg-border mx-1" />
          <button
            type="button"
            onClick={() => format('formatBlock', '<h1>')}
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
            title="一级标题 H1"
          >
            <Heading1 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => format('formatBlock', '<h2>')}
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
            title="二级标题 H2"
          >
            <Heading2 className="w-4 h-4" />
          </button>
          <div className="w-[1px] h-4 bg-border mx-1" />
          <button
            type="button"
            onClick={() => format('insertUnorderedList')}
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
            title="无序列表"
          >
            <List className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => format('insertOrderedList')}
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
            title="有序列表"
          >
            <ListOrdered className="w-4 h-4" />
          </button>
          <div className="w-[1px] h-4 bg-border mx-1" />
          <button
            type="button"
            onClick={() => format('formatBlock', '<blockquote>')}
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
            title="引用 (Quote)"
          >
            <Quote className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => format('formatBlock', '<pre>')}
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
            title="代码块 (Code Block)"
          >
            <Code className="w-4 h-4" />
          </button>
        </div>

        {/* ContentEditable Visual Area */}
        <div
          ref={editorRef}
          contentEditable
          onInput={handleInput}
          dangerouslySetInnerHTML={{ __html: htmlContent }}
          className="p-6 text-foreground text-sm focus:outline-none min-h-[300px] leading-relaxed prose prose-sm dark:prose-invert max-w-none"
        />
      </div>

      {/* Exported HTML Code */}
      <div className="flex flex-col rounded-2xl bg-card border border-border shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/60 bg-muted/20 text-xs">
          <span className="font-semibold text-foreground">导出的 HTML 源码</span>
          <CopyButton text={htmlContent} />
        </div>
        <textarea
          readOnly
          value={htmlContent}
          className="flex-1 w-full p-4 bg-muted/10 font-mono text-xs text-foreground focus:outline-none min-h-[140px] resize-none"
        />
      </div>
    </div>
  );
}
