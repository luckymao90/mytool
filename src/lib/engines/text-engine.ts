import { diff_match_patch } from 'diff-match-patch';
import { pinyin } from 'pinyin-pro';
import * as OpenCC from 'opencc-js';

// Text Diff
export function computeDiff(text1: string, text2: string) {
  const dmp = new diff_match_patch();
  const a = dmp.diff_linesToChars_(text1, text2);
  const diffs = dmp.diff_main(a.chars1, a.chars2, false);
  dmp.diff_charsToLines_(diffs, a.lineArray);
  dmp.diff_cleanupSemantic(diffs);
  return diffs;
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
  const digit = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖'];
  const raw = String(n).trim().replace(/,/g, '');
  if (!raw || Number.isNaN(Number(raw))) return '无效金额';

  const negative = raw.startsWith('-');
  const abs = negative ? raw.slice(1) : raw;
  const [intPartRaw, fracRaw = ''] = abs.split('.');
  const fracDigits = (fracRaw + '00').slice(0, 2);
  const roundUp = fracRaw.length > 2 && Number(fracRaw[2]) >= 5;
  let fen = Number(fracDigits) + (roundUp ? 1 : 0);
  let integerPart = Number(intPartRaw || '0');
  if (fen >= 100) {
    integerPart += 1;
    fen -= 100;
  }

  const jiao = Math.floor(fen / 10);
  const fenDigit = fen % 10;
  let fraction = '';
  if (jiao === 0 && fenDigit === 0) {
    fraction = '整';
  } else {
    if (jiao > 0) fraction += digit[jiao] + '角';
    else if (fenDigit > 0 && integerPart > 0) fraction += '零';
    if (fenDigit > 0) fraction += digit[fenDigit] + '分';
  }

  const head = negative ? '负' : '';
  if (integerPart === 0) {
    if (fraction === '整') return head + '零元整';
    return head + '零元' + fraction;
  }

  const unit = [
    ['元', '万', '亿'],
    ['', '拾', '佰', '仟'],
  ];
  let s = fraction;
  let nInt = integerPart;
  for (let i = 0; i < unit[0].length && nInt > 0; i++) {
    let p = '';
    for (let j = 0; j < unit[1].length && nInt > 0; j++) {
      p = digit[nInt % 10] + unit[1][j] + p;
      nInt = Math.floor(nInt / 10);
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

export function zipString(text: string, mode: 'all' | 'spaces' | 'blank-lines' = 'spaces'): string {
  if (mode === 'all') return text.replace(/\s+/g, '');
  if (mode === 'blank-lines') return text.replace(/\n{2,}/g, '\n').trim();
  return text.replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').trim();
}

export function nativeToUnicode(text: string): string {
  return Array.from(text)
    .map((ch) => {
      const code = ch.codePointAt(0) || 0;
      return code > 127 ? '\\u' + code.toString(16).padStart(4, '0') : ch;
    })
    .join('');
}

export function unicodeToNative(text: string): string {
  return text.replace(/\\u([0-9a-fA-F]{4})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
}

export function describeKeyCodes(text: string): string {
  if (!text) return '';
  return Array.from(text)
    .map((ch) => {
      const code = ch.codePointAt(0) || 0;
      const visible = ch === '\n' ? '\\n' : ch === '\t' ? '\\t' : ch === ' ' ? 'Space' : ch;
      return `${visible.padEnd(6)} charCode=${code}  keyCode=${code}  U+${code.toString(16).toUpperCase().padStart(4, '0')}`;
    })
    .join('\n');
}

export function urlEncode(text: string): string {
  return encodeURIComponent(text);
}

export function urlDecode(text: string): string {
  try {
    return decodeURIComponent(text.replace(/\+/g, '%20'));
  } catch {
    return text;
  }
}

export function jsEscape(text: string): string {
  return text.replace(/[^\w@*+\-./]/g, (c) => {
    const code = c.charCodeAt(0);
    return code < 256
      ? '%' + code.toString(16).toUpperCase().padStart(2, '0')
      : '%u' + code.toString(16).toUpperCase().padStart(4, '0');
  });
}

export function jsUnescape(text: string): string {
  return text.replace(/%u([0-9a-fA-F]{4})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16))).replace(/%([0-9a-fA-F]{2})/g, (_, hex) =>
    String.fromCharCode(parseInt(hex, 16))
  );
}

export function utf8ToHex(text: string): string {
  return Array.from(new TextEncoder().encode(text))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join(' ');
}

export function hexToUtf8(hex: string): string {
  const bytes = hex
    .trim()
    .split(/[\s,]+/)
    .filter(Boolean)
    .map((x) => parseInt(x.replace(/^0x/i, ''), 16));
  if (bytes.some((b) => Number.isNaN(b))) return '无效的十六进制字节';
  return new TextDecoder().decode(Uint8Array.from(bytes));
}

export function unicodeDump(text: string): string {
  return Array.from(text)
    .map((ch) => {
      const code = ch.codePointAt(0) || 0;
      return `${ch}  U+${code.toString(16).toUpperCase().padStart(4, '0')}  ${code}`;
    })
    .join('\n');
}

export function asciiEncode(text: string): string {
  return Array.from(text)
    .map((ch) => String(ch.charCodeAt(0)))
    .join(' ');
}

export function asciiDecode(text: string): string {
  return text
    .trim()
    .split(/[\s,]+/)
    .filter(Boolean)
    .map((n) => String.fromCharCode(Number(n)))
    .join('');
}

export function replaceAllText(text: string, find: string, replace: string): string {
  if (!find) return text;
  return text.split(find).join(replace);
}
