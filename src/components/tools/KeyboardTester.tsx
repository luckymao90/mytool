'use client';

import React, { useState, useEffect } from 'react';
import { Keyboard, RotateCcw, Sparkles } from 'lucide-react';

export function KeyboardTester() {
  const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());
  const [currentKey, setCurrentKey] = useState<{
    key: string;
    code: string;
    keyCode: number;
    which: number;
    altKey: boolean;
    ctrlKey: boolean;
    shiftKey: boolean;
    metaKey: boolean;
  } | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      e.preventDefault();
      setCurrentKey({
        key: e.key,
        code: e.code,
        keyCode: e.keyCode,
        which: e.which,
        altKey: e.altKey,
        ctrlKey: e.ctrlKey,
        shiftKey: e.shiftKey,
        metaKey: e.metaKey,
      });
      setPressedKeys((prev) => new Set(prev).add(e.code));
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleReset = () => {
    setPressedKeys(new Set());
    setCurrentKey(null);
  };

  const keyboardRows = [
    ['Escape', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12'],
    ['Backquote', 'Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus', 'Equal', 'Backspace'],
    ['Tab', 'KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT', 'KeyY', 'KeyU', 'KeyI', 'KeyO', 'KeyP', 'BracketLeft', 'BracketRight', 'Backslash'],
    ['CapsLock', 'KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon', 'Quote', 'Enter'],
    ['ShiftLeft', 'KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN', 'KeyM', 'Comma', 'Period', 'Slash', 'ShiftRight'],
    ['ControlLeft', 'AltLeft', 'MetaLeft', 'Space', 'MetaRight', 'AltRight', 'ControlRight'],
  ];

  const keyLabels: Record<string, string> = {
    Backquote: '`', Minus: '-', Equal: '=', Backspace: '⌫ Backspace',
    Tab: '⇥ Tab', BracketLeft: '[', BracketRight: ']', Backslash: '\\',
    CapsLock: '⇪ Caps', Semicolon: ';', Quote: "'", Enter: '↵ Enter',
    ShiftLeft: '⇧ Shift', ShiftRight: '⇧ Shift',
    ControlLeft: 'Ctrl', ControlRight: 'Ctrl',
    AltLeft: 'Alt', AltRight: 'Alt',
    MetaLeft: 'Win/Cmd', MetaRight: 'Win/Cmd',
    Space: 'Spacebar',
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Realtime Event Info Card */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-card border border-border flex flex-col gap-1">
          <span className="text-xs text-muted-foreground font-medium">按键 Key</span>
          <span className="text-xl font-bold font-mono text-primary truncate">
            {currentKey?.key || '请按任意键'}
          </span>
        </div>
        <div className="p-4 rounded-2xl bg-card border border-border flex flex-col gap-1">
          <span className="text-xs text-muted-foreground font-medium">Code 代码</span>
          <span className="text-xl font-bold font-mono text-foreground truncate">
            {currentKey?.code || '-'}
          </span>
        </div>
        <div className="p-4 rounded-2xl bg-card border border-border flex flex-col gap-1">
          <span className="text-xs text-muted-foreground font-medium">KeyCode 键值</span>
          <span className="text-xl font-bold font-mono text-foreground truncate">
            {currentKey?.keyCode || '-'}
          </span>
        </div>
        <div className="p-4 rounded-2xl bg-card border border-border flex flex-col gap-1">
          <span className="text-xs text-muted-foreground font-medium">已测试按键数</span>
          <span className="text-xl font-bold font-mono text-emerald-500 truncate">
            {pressedKeys.size} 键
          </span>
        </div>
      </div>

      {/* Virtual Keyboard Grid */}
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col gap-2.5 overflow-x-auto">
        <div className="flex items-center justify-between pb-3 border-b border-border/40 mb-2">
          <div className="flex items-center gap-2 font-semibold text-sm">
            <Keyboard className="w-4 h-4 text-primary" />
            <span>实时全键盘状态检测</span>
          </div>
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted border border-border/40 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>重置测试</span>
          </button>
        </div>

        {keyboardRows.map((row, rIdx) => (
          <div key={rIdx} className="flex gap-1.5 justify-center min-w-[720px]">
            {row.map((code) => {
              const isPressed = pressedKeys.has(code);
              const label = keyLabels[code] || code.replace('Key', '').replace('Digit', '');
              const isWide = ['Backspace', 'Tab', 'CapsLock', 'Enter', 'ShiftLeft', 'ShiftRight', 'Space'].includes(code);
              return (
                <div
                  key={code}
                  className={`flex items-center justify-center rounded-lg border text-xs font-mono font-medium transition-all duration-150 select-none ${
                    code === 'Space' ? 'w-64 h-10' : isWide ? 'px-3 h-10 min-w-[60px]' : 'w-10 h-10'
                  } ${
                    isPressed
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-600 dark:text-emerald-400 scale-95 shadow-sm'
                      : 'bg-muted/40 border-border/70 text-foreground/80'
                  }`}
                >
                  <span>{label}</span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
