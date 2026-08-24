import CryptoJS from 'crypto-js';

// MD5
export function md5Encrypt(text: string): {
  md5_32_lower: string;
  md5_32_upper: string;
  md5_16_lower: string;
  md5_16_upper: string;
} {
  const hash32 = CryptoJS.MD5(text).toString(CryptoJS.enc.Hex);
  const hash16 = hash32.substring(8, 24);
  return {
    md5_32_lower: hash32.toLowerCase(),
    md5_32_upper: hash32.toUpperCase(),
    md5_16_lower: hash16.toLowerCase(),
    md5_16_upper: hash16.toUpperCase(),
  };
}

// SHA Series & Full Hash Suite
export function allHash(text: string): Record<string, string> {
  return {
    md5: CryptoJS.MD5(text).toString(),
    sha1: CryptoJS.SHA1(text).toString(),
    sha224: CryptoJS.SHA224(text).toString(),
    sha256: CryptoJS.SHA256(text).toString(),
    sha384: CryptoJS.SHA384(text).toString(),
    sha512: CryptoJS.SHA512(text).toString(),
    sha3: CryptoJS.SHA3(text).toString(),
    ripemd160: CryptoJS.RIPEMD160(text).toString(),
  };
}

// Base64
export function base64Encode(text: string): string {
  const utf8Word = CryptoJS.enc.Utf8.parse(text);
  return CryptoJS.enc.Base64.stringify(utf8Word);
}

export function base64Decode(encoded: string): { success: boolean; result: string; error?: string } {
  try {
    const word = CryptoJS.enc.Base64.parse(encoded);
    const decoded = CryptoJS.enc.Utf8.stringify(word);
    return { success: true, result: decoded };
  } catch (err: any) {
    return { success: false, result: '', error: err.message || 'Base64 解码失败' };
  }
}

// AES
export function aesEncrypt(text: string, secretKey: string, mode = 'CBC', iv = ''): string {
  const key = CryptoJS.enc.Utf8.parse(secretKey);
  const ivWord = iv ? CryptoJS.enc.Utf8.parse(iv) : CryptoJS.enc.Utf8.parse(secretKey.padEnd(16, '0').slice(0, 16));
  const options: any = {
    mode: mode === 'ECB' ? CryptoJS.mode.ECB : CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  };
  if (mode !== 'ECB') {
    options.iv = ivWord;
  }
  return CryptoJS.AES.encrypt(text, key, options).toString();
}

export function aesDecrypt(ciphertext: string, secretKey: string, mode = 'CBC', iv = ''): { success: boolean; result: string; error?: string } {
  try {
    const key = CryptoJS.enc.Utf8.parse(secretKey);
    const ivWord = iv ? CryptoJS.enc.Utf8.parse(iv) : CryptoJS.enc.Utf8.parse(secretKey.padEnd(16, '0').slice(0, 16));
    const options: any = {
      mode: mode === 'ECB' ? CryptoJS.mode.ECB : CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    };
    if (mode !== 'ECB') {
      options.iv = ivWord;
    }
    const decrypted = CryptoJS.AES.decrypt(ciphertext, key, options);
    const text = decrypted.toString(CryptoJS.enc.Utf8);
    if (!text) throw new Error('解密结果为空或密钥错误');
    return { success: true, result: text };
  } catch (err: any) {
    return { success: false, result: '', error: err.message || 'AES 解密失败' };
  }
}

// DES
export function desEncrypt(text: string, secretKey: string): string {
  return CryptoJS.DES.encrypt(text, secretKey).toString();
}

export function desDecrypt(ciphertext: string, secretKey: string): { success: boolean; result: string; error?: string } {
  try {
    const decrypted = CryptoJS.DES.decrypt(ciphertext, secretKey);
    const text = decrypted.toString(CryptoJS.enc.Utf8);
    if (!text) throw new Error('解密结果为空或密钥错误');
    return { success: true, result: text };
  } catch (err: any) {
    return { success: false, result: '', error: err.message || 'DES 解密失败' };
  }
}

// TripleDES
export function tripleDesEncrypt(text: string, secretKey: string): string {
  return CryptoJS.TripleDES.encrypt(text, secretKey).toString();
}

export function tripleDesDecrypt(ciphertext: string, secretKey: string): { success: boolean; result: string; error?: string } {
  try {
    const decrypted = CryptoJS.TripleDES.decrypt(ciphertext, secretKey);
    const text = decrypted.toString(CryptoJS.enc.Utf8);
    if (!text) throw new Error('解密结果为空或密钥错误');
    return { success: true, result: text };
  } catch (err: any) {
    return { success: false, result: '', error: err.message || 'TripleDES 解密失败' };
  }
}

// RC4
export function rc4Encrypt(text: string, secretKey: string): string {
  return CryptoJS.RC4.encrypt(text, secretKey).toString();
}

export function rc4Decrypt(ciphertext: string, secretKey: string): { success: boolean; result: string; error?: string } {
  try {
    const decrypted = CryptoJS.RC4.decrypt(ciphertext, secretKey);
    const text = decrypted.toString(CryptoJS.enc.Utf8);
    if (!text) throw new Error('解密结果为空或密钥错误');
    return { success: true, result: text };
  } catch (err: any) {
    return { success: false, result: '', error: err.message || 'RC4 解密失败' };
  }
}

// Rabbit
export function rabbitEncrypt(text: string, secretKey: string): string {
  return CryptoJS.Rabbit.encrypt(text, secretKey).toString();
}

export function rabbitDecrypt(ciphertext: string, secretKey: string): { success: boolean; result: string; error?: string } {
  try {
    const decrypted = CryptoJS.Rabbit.decrypt(ciphertext, secretKey);
    const text = decrypted.toString(CryptoJS.enc.Utf8);
    if (!text) throw new Error('解密结果为空或密钥错误');
    return { success: true, result: text };
  } catch (err: any) {
    return { success: false, result: '', error: err.message || 'Rabbit 解密失败' };
  }
}

// UUID v4 Generator
export function generateUUID(count = 1, uppercase = false, withHyphens = true): string[] {
  const result: string[] = [];
  for (let i = 0; i < count; i++) {
    let uuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
    if (!withHyphens) uuid = uuid.replace(/-/g, '');
    result.push(uppercase ? uuid.toUpperCase() : uuid.toLowerCase());
  }
  return result;
}

// Windows GUID Generator
export function generateGUID(count = 1, uppercase = true): string[] {
  return generateUUID(count, uppercase, true);
}

// Random Password Generator
export function generatePassword(options: {
  length: number;
  useUpper: boolean;
  useLower: boolean;
  useNumbers: boolean;
  useSymbols: boolean;
  count?: number;
}): string[] {
  const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lower = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

  let pool = '';
  if (options.useUpper) pool += upper;
  if (options.useLower) pool += lower;
  if (options.useNumbers) pool += numbers;
  if (options.useSymbols) pool += symbols;
  if (!pool) pool = lower + numbers;

  const count = options.count || 1;
  const list: string[] = [];
  for (let c = 0; c < count; c++) {
    let pwd = '';
    for (let i = 0; i < options.length; i++) {
      pwd += pool.charAt(Math.floor(Math.random() * pool.length));
    }
    list.push(pwd);
  }
  return list;
}

// Morse Code Dictionary
const MORSE_MAP: Record<string, string> = {
  A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.',
  H: '....', I: '..', J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.',
  O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-',
  V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..',
  '1': '.----', '2': '..---', '3': '...--', '4': '....-', '5': '.....',
  '6': '-....', '7': '--...', '8': '---..', '9': '----.', '0': '-----',
  ' ': '/', '.': '.-.-.-', ',': '--..--', '?': '..--..', "'": '.----.',
  '!': '-.-.--', '/': '-..-.', '(': '-.--.', ')': '-.--.-', '&': '.-...',
  ':': '---...', ';': '-.-.-.', '=': '-...-', '+': '.-.-.', '-': '-....-',
  _: '..--.-', '"': '.-..-.', $: '...-..-', '@': '.--.-.',
};

const REVERSE_MORSE: Record<string, string> = Object.entries(MORSE_MAP).reduce((acc, [k, v]) => {
  acc[v] = k;
  return acc;
}, {} as Record<string, string>);

export function morseEncode(text: string): string {
  return text
    .toUpperCase()
    .split('')
    .map((c) => MORSE_MAP[c] || c)
    .join(' ');
}

export function morseDecode(morse: string): string {
  return morse
    .split(/\s+/)
    .map((code) => (code === '/' ? ' ' : REVERSE_MORSE[code] || code))
    .join('');
}

// IP <-> Integer
export function ipToLong(ip: string): number {
  return (
    ip
      .split('.')
      .reduce((acc, octet) => (acc << 8) + parseInt(octet, 10), 0) >>> 0
  );
}

export function longToIp(long: number): string {
  return [
    (long >>> 24) & 255,
    (long >>> 16) & 255,
    (long >>> 8) & 255,
    long & 255,
  ].join('.');
}

// URL Hex Encoding
export function urlHexEncode(url: string): string {
  return url
    .split('')
    .map((c) => '%' + c.charCodeAt(0).toString(16).padStart(2, '0'))
    .join('');
}

// Thunder, Flashget, QQ Download URL Converter
export function thunderUrlEncode(url: string): { thunder: string; flashget: string; qqdl: string } {
  const thunder = 'thunder://' + base64Encode(`AA${url}ZZ`);
  const flashget = 'flashget://' + base64Encode(`[FLASHGET]${url}[FLASHGET]`);
  const qqdl = 'qqdl://' + base64Encode(url);
  return { thunder, flashget, qqdl };
}

export function thunderUrlDecode(encodedUrl: string): string {
  try {
    if (encodedUrl.startsWith('thunder://')) {
      const decoded = base64Decode(encodedUrl.replace('thunder://', '')).result;
      return decoded.replace(/^AA/, '').replace(/ZZ$/, '');
    } else if (encodedUrl.startsWith('flashget://')) {
      const decoded = base64Decode(encodedUrl.replace('flashget://', '')).result;
      return decoded.replace(/^\[FLASHGET\]/, '').replace(/\[FLASHGET\]$/, '');
    } else if (encodedUrl.startsWith('qqdl://')) {
      return base64Decode(encodedUrl.replace('qqdl://', '')).result;
    }
  } catch {
    // fallback
  }
  return encodedUrl;
}

// htpasswd Generator
export function generateHtpasswd(username: string, pass: string): string {
  const hash = CryptoJS.MD5(pass).toString(CryptoJS.enc.Base64);
  return `${username}:$apr1$${Math.random().toString(36).substring(2, 10)}$${hash}`;
}
