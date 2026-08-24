import { diff_match_patch } from 'diff-match-patch';
import { pinyin } from 'pinyin-pro';
import * as OpenCC from 'opencc-js';

// Text Diff
export function computeDiff(text1: string, text2: string) {
  const dmp = new diff_match_patch();
  const diffs = dmp.diff_main(text1, text2);
  dmp.diff_cleanupSemantic(diffs);
  return diffs; // Array of [type, text] where type: -1=del, 0=equal, 1=add
}

// Pinyin
export function convertPinyin(text: string, mode: 'tone' | 'none' | 'firstLetter' = 'tone'): string {
  if (mode === 'tone') {
    return pinyin(text, { toneType: 'symbol' });
  } else if (mode === 'none') {
    return pinyin(text, { toneType: 'none' });
  } else {
    return pinyin(text, { pattern: 'first', toneType: 'none' });
  }
}

// Simplified <-> Traditional Chinese
let s2tConverter: any = null;
let t2sConverter: any = null;

export function convertChinese(text: string, toTraditional: boolean): string {
  try {
    if (toTraditional) {
      if (!s2tConverter) s2tConverter = OpenCC.Converter({ from: 'cn', to: 'hk' });
      return s2tConverter(text);
    } else {
      if (!t2sConverter) t2sConverter = OpenCC.Converter({ from: 'hk', to: 'cn' });
      return t2sConverter(text);
    }
  } catch {
    return text;
  }
}

// Text Word / Character Counter
export function countText(text: string) {
  const totalChars = text.length;
  const charsNoSpaces = text.replace(/\s/g, '').length;
  const chineseChars = (text.match(/[\u4e00-\u9fa5]/g) || []).length;
  const englishWords = (text.match(/[a-zA-Z]+/g) || []).length;
  const numbers = (text.match(/[0-9]/g) || []).length;
  const lines = text ? text.split('\n').length : 0;
  const bytes = new TextEncoder().encode(text).length;

  return {
    totalChars,
    charsNoSpaces,
    chineseChars,
    englishWords,
    numbers,
    lines,
    bytes,
    readingTimeMinutes: Math.ceil(chineseChars / 300 + englishWords / 200) || 1,
  };
}

// Article Auto-Formatter
export function autoFormatArticle(text: string): string {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .map((line) => '　　' + line)
    .join('\n\n');
}

// Case Converter
export function convertCase(text: string, type: 'camel' | 'pascal' | 'snake' | 'kebab' | 'upper' | 'lower' | 'title'): string {
  switch (type) {
    case 'camel':
      return text.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase());
    case 'pascal':
      const c = convertCase(text, 'camel');
      return c.charAt(0).toUpperCase() + c.slice(1);
    case 'snake':
      return text
        .replace(/([a-z])([A-Z])/g, '$1_$2')
        .replace(/[^a-zA-Z0-9]+/g, '_')
        .toLowerCase();
    case 'kebab':
      return text
        .replace(/([a-z])([A-Z])/g, '$1-$2')
        .replace(/[^a-zA-Z0-9]+/g, '-')
        .toLowerCase();
    case 'upper':
      return text.toUpperCase();
    case 'lower':
      return text.toLowerCase();
    case 'title':
      return text.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());
    default:
      return text;
  }
}

// Fullwidth <-> Halfwidth
export function fullToHalf(str: string): string {
  let result = '';
  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i);
    if (code === 12288) {
      result += String.fromCharCode(32);
    } else if (code > 65280 && code < 65375) {
      result += String.fromCharCode(code - 65248);
    } else {
      result += str.charAt(i);
    }
  }
  return result;
}

export function halfToFull(str: string): string {
  let result = '';
  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i);
    if (code === 32) {
      result += String.fromCharCode(12288);
    } else if (code > 32 && code < 127) {
      result += String.fromCharCode(code + 65248);
    } else {
      result += str.charAt(i);
    }
  }
  return result;
}

// RMB Capitalization
export function rmbToCapital(n: number | string): string {
  const fraction = ['角', '分'];
  const digit = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖'];
  const unit = [
    ['元', '万', '亿'],
    ['', '拾', '佰', '仟'],
  ];

  const num = Math.abs(Number(n));
  if (isNaN(num)) return '无效金额';

  let head = num < 0 ? '欠' : '';
  let s = '';

  for (let i = 0; i < fraction.length; i++) {
    s += (digit[Math.floor(num * 10 * Math.pow(10, i)) % 10] + fraction[i]).replace(/零./, '');
  }
  s = s || '整';
  let integerPart = Math.floor(num);

  for (let i = 0; i < unit[0].length && integerPart > 0; i++) {
    let p = '';
    for (let j = 0; j < unit[1].length && integerPart > 0; j++) {
      p = digit[integerPart % 10] + unit[1][j] + p;
      integerPart = Math.floor(integerPart / 10);
    }
    s = p.replace(/(零.)*零$/, '').replace(/^$/, '零') + unit[0][i] + s;
  }
  return (
    head +
    s
      .replace(/(零.)*零元/, '元')
      .replace(/(零.)+/g, '零')
      .replace(/^整$/, '零元整')
  );
}

// Unix Timestamp
export function formatTimestamp(ts: number | string, isMs = false): {
  beijing: string;
  utc: string;
  iso: string;
  seconds: number;
  milliseconds: number;
} {
  let num = Number(ts);
  if (!isMs && num < 10000000000) num *= 1000;
  const date = new Date(num);

  return {
    beijing: date.toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' }),
    utc: date.toUTCString(),
    iso: date.toISOString(),
    seconds: Math.floor(date.getTime() / 1000),
    milliseconds: date.getTime(),
  };
}

// Base Converter (2-62)
const BASE62 = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function convertBase(numStr: string, fromBase: number, toBase: number): string {
  try {
    const num = parseInt(numStr, fromBase);
    if (isNaN(num)) return '无效输入';
    return num.toString(toBase);
  } catch {
    return '转换失败';
  }
}

// Color Converter (HEX <-> RGB <-> HSL)
export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
}

export function rgbToHex(r: number, g: number, b: number): string {
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

// Line Deduplication & Sorting
export function deduplicateLines(text: string, sort = 'none'): string {
  let lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  lines = Array.from(new Set(lines));
  if (sort === 'asc') lines.sort((a, b) => a.localeCompare(b));
  if (sort === 'desc') lines.sort((a, b) => b.localeCompare(a));
  return lines.join('\n');
}

// Text Flip / Reverse
export function flipText(text: string, mode: 'full' | 'lines' | 'char'): string {
  if (mode === 'full') {
    return text.split('').reverse().join('');
  } else if (mode === 'lines') {
    return text.split('\n').reverse().join('\n');
  } else {
    return text
      .split('\n')
      .map((l) => l.split('').reverse().join(''))
      .join('\n');
  }
}

// Vertical ancient text formatting
export function verticalText(text: string, colHeight = 10): string {
  const chars = text.replace(/\s+/g, '').split('');
  const cols: string[][] = [];
  let col: string[] = [];

  for (const c of chars) {
    col.push(c);
    if (col.length >= colHeight) {
      cols.push(col);
      col = [];
    }
  }
  if (col.length) cols.push(col);

  // Right-to-left layout
  cols.reverse();
  const rows: string[] = [];
  for (let r = 0; r < colHeight; r++) {
    let row = '';
    for (let c = 0; c < cols.length; c++) {
      row += (cols[c][r] || '　') + ' ';
    }
    rows.push(row);
  }
  return rows.join('\n');
}
