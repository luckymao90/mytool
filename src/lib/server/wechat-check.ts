import { normalizeHttpUrl } from './net-utils';
import { resolvePublicHost } from './ssrf';
import { BROWSER_UA, FetchPublicError } from './fetch-public';

export type WechatLevel = 'safe' | 'blocked' | 'unknown';

export interface WechatCheckResult {
  url: string;
  blocked: boolean | null;
  level: WechatLevel;
  statusText: string;
  source: 'tencent_urlsec' | 'wechat_official' | 'unavailable';
  officialChecker: string;
  checkedAt: string;
  hint?: string;
}

const URLSEC_VALID =
  'https://cgi.urlsec.qq.com/index.php?m=url&a=validUrl&url=';

export async function checkWechatUrl(input: string): Promise<WechatCheckResult> {
  const url = normalizeHttpUrl(input);
  await resolvePublicHost(url.hostname);

  const checkedAt = new Date().toISOString();
  const officialChecker = `https://urlsec.qq.com/check.html?url=${encodeURIComponent(url.href)}`;

  const official = await checkViaWeChatOfficial(url.href);
  if (official) {
    return {
      url: url.href,
      blocked: official.blocked,
      level: official.level,
      statusText: official.statusText,
      source: 'wechat_official',
      officialChecker,
      checkedAt,
    };
  }

  const urlsec = await checkViaUrlsec(url.href);
  if (urlsec && urlsec.level !== 'unknown') {
    return {
      url: url.href,
      blocked: urlsec.blocked,
      level: urlsec.level,
      statusText: urlsec.statusText,
      source: 'tencent_urlsec',
      officialChecker,
      checkedAt,
    };
  }

  return {
    url: url.href,
    blocked: null,
    level: 'unknown',
    statusText: '无法自动判定',
    source: 'unavailable',
    officialChecker,
    checkedAt,
    hint: '腾讯网址安全中心已对接口启用验证码/系统升级，服务端无法代查。请打开官方页面人工确认，或配置 WECHAT_APP_ID / WECHAT_APP_SECRET 使用公众号短链检测。',
  };
}

async function checkViaUrlsec(targetUrl: string): Promise<{
  blocked: boolean | null;
  level: WechatLevel;
  statusText: string;
} | null> {
  try {
    const res = await fetch(`${URLSEC_VALID}${encodeURIComponent(targetUrl)}`, {
      headers: {
        'User-Agent': BROWSER_UA,
        Referer: 'https://urlsec.qq.com/check.html',
        Accept: 'application/json,text/javascript,*/*;q=0.8',
      },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return interpretUrlsec(data);
  } catch {
    return null;
  }
}

function interpretUrlsec(data: any): { blocked: boolean | null; level: WechatLevel; statusText: string } {
  if (!data || typeof data !== 'object') {
    return { blocked: null, level: 'unknown', statusText: '上游返回无法解析' };
  }

  const reCode = data.reCode;
  if (reCode === -300 || reCode === -109) {
    return { blocked: null, level: 'unknown', statusText: String(data.data || '上游需要验证码或正在升级') };
  }

  const payload = data.data;
  const payloadText = typeof payload === 'string' ? payload : JSON.stringify(payload ?? '');

  if (typeof payload === 'object' && payload) {
    const evil = Number(payload.eviltype ?? payload.urltype ?? 0);
    if (Number.isFinite(evil) && evil > 0 && evil !== 1) {
      return { blocked: true, level: 'blocked', statusText: '疑似被拦截或标记为危险网站' };
    }
    if (payload.whitetype === 1 || payload === 'ok') {
      return { blocked: false, level: 'safe', statusText: '未发现拦截标记' };
    }
  }

  if (/危险|拦截|屏蔽|evil|block/i.test(payloadText) && !/未拦截|未被/.test(payloadText)) {
    return { blocked: true, level: 'blocked', statusText: '疑似被拦截' };
  }
  if (payload === 'ok' || (/安全|正常|white/i.test(payloadText) && !/升级|验证码/.test(payloadText))) {
    return { blocked: false, level: 'safe', statusText: '未发现拦截标记' };
  }

  return { blocked: null, level: 'unknown', statusText: '上游结果无法判定' };
}

let cachedToken: { value: string; expireAt: number } | null = null;

async function checkViaWeChatOfficial(targetUrl: string): Promise<{
  blocked: boolean;
  level: WechatLevel;
  statusText: string;
} | null> {
  const appId = process.env.WECHAT_APP_ID;
  const secret = process.env.WECHAT_APP_SECRET;
  if (!appId || !secret) return null;

  const token = await getWeChatToken(appId, secret);
  if (!token) return null;

  try {
    const res = await fetch(`https://api.weixin.qq.com/cgi-bin/shorturl?access_token=${encodeURIComponent(token)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'User-Agent': BROWSER_UA },
      body: JSON.stringify({ action: 'long2short', long_url: targetUrl }),
      signal: AbortSignal.timeout(8000),
    });
    const data = (await res.json()) as { errcode?: number; errmsg?: string; short_url?: string };
    if (data.errcode === 0 && data.short_url) {
      return { blocked: false, level: 'safe', statusText: '公众号短链接口可生成，域名未被微信拦截' };
    }
    const blockedCodes = new Set([40229, 40165, 85005, 40066, 40201]);
    if (typeof data.errcode === 'number' && blockedCodes.has(data.errcode)) {
      return { blocked: true, level: 'blocked', statusText: `公众号短链接口判定拦截（errcode ${data.errcode}）` };
    }
    return null;
  } catch (err) {
    if (err instanceof FetchPublicError) throw err;
    return null;
  }
}

async function getWeChatToken(appId: string, secret: string): Promise<string | null> {
  if (cachedToken && cachedToken.expireAt > Date.now()) return cachedToken.value;
  try {
    const res = await fetch(
      `https://api.weixin.qq.com/cgi-bin/token?grant_type=client_credential&appid=${encodeURIComponent(appId)}&secret=${encodeURIComponent(secret)}`,
      { signal: AbortSignal.timeout(8000), headers: { 'User-Agent': BROWSER_UA } },
    );
    const data = (await res.json()) as { access_token?: string; expires_in?: number; errcode?: number };
    if (!data.access_token) return null;
    cachedToken = {
      value: data.access_token,
      expireAt: Date.now() + Math.max(60, (data.expires_in || 7200) - 200) * 1000,
    };
    return cachedToken.value;
  } catch {
    return null;
  }
}
