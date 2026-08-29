import { Readability } from '@mozilla/readability';
import { parseHTML } from 'linkedom';
import { fetchPublicUrl } from './fetch-public';
import { decodeHtmlBuffer } from './html-decode';
import { normalizeHttpUrl } from './net-utils';

export interface ArticleExtractResult {
  sourceUrl: string;
  finalUrl: string;
  status: number;
  title: string;
  byline: string;
  excerpt: string;
  siteName: string;
  contentHtml: string;
  contentText: string;
  length: number;
  extractor: 'readability' | 'fallback';
  publishedTime?: string;
}

export async function extractArticle(input: string): Promise<ArticleExtractResult> {
  const requested = normalizeHttpUrl(input);
  const fetched = await fetchPublicUrl(requested.href);
  const html = decodeHtmlBuffer(fetched.buffer, fetched.contentType);
  const extracted = extractFromHtml(html, fetched.finalUrl);

  if (!extracted.contentText || extracted.contentText.replace(/\s+/g, '').length < 80) {
    throw Object.assign(new Error('目标页没有可抽取的正文（可能是需要脚本渲染的 SPA、登录墙或反爬页面）'), {
      code: 'NOT_FOUND',
    });
  }

  return {
    sourceUrl: requested.href,
    finalUrl: fetched.finalUrl,
    status: fetched.status,
    ...extracted,
  };
}

function extractFromHtml(html: string, url: string) {
  const window = parseHTML(injectBase(html, url));
  const document = window.document as unknown as Document;

  try {
    const article = new Readability(document).parse();
    if (article?.textContent && article.textContent.replace(/\s+/g, '').length >= 80) {
      return {
        title: article.title || pickMeta(document, 'og:title') || document.title || '',
        byline: article.byline || '',
        excerpt: article.excerpt || pickMeta(document, 'description') || '',
        siteName: article.siteName || pickMeta(document, 'og:site_name') || hostnameOf(url),
        contentHtml: article.content || '',
        contentText: cleanText(article.textContent),
        length: article.length || cleanText(article.textContent).length,
        extractor: 'readability' as const,
        publishedTime: article.publishedTime || pickMeta(document, 'article:published_time') || undefined,
      };
    }
  } catch {
    // fall through to selector fallback
  }

  const fallback = fallbackMain(document);
  const title = pickMeta(document, 'og:title') || document.title || '';
  const text = cleanText(fallback.text || pickMeta(document, 'description') || pickMeta(document, 'og:description'));
  return {
    title,
    byline: '',
    excerpt: pickMeta(document, 'description') || pickMeta(document, 'og:description') || text.slice(0, 180),
    siteName: pickMeta(document, 'og:site_name') || hostnameOf(url),
    contentHtml: fallback.html,
    contentText: text,
    length: text.length,
    extractor: 'fallback' as const,
    publishedTime: pickMeta(document, 'article:published_time') || undefined,
  };
}

function injectBase(html: string, url: string): string {
  if (/<base\s/i.test(html)) return html;
  if (/<head[^>]*>/i.test(html)) {
    return html.replace(/<head[^>]*>/i, (match) => `${match}<base href="${escapeAttr(url)}">`);
  }
  return `<base href="${escapeAttr(url)}">${html}`;
}

function fallbackMain(document: Document): { html: string; text: string } {
  const selectors = ['article', 'main', '#content', '#main', '.post', '.entry-content', '.article-content', '.post-content'];
  for (const selector of selectors) {
    const node = document.querySelector(selector);
    if (node && (node.textContent || '').replace(/\s+/g, '').length >= 80) {
      return { html: node.innerHTML, text: node.textContent || '' };
    }
  }
  const body = document.body?.textContent || '';
  return { html: '', text: body };
}

function pickMeta(document: Document, name: string): string {
  const property = document.querySelector(`meta[property="${name}"]`)?.getAttribute('content');
  if (property) return property.trim();
  const named = document.querySelector(`meta[name="${name}"]`)?.getAttribute('content');
  return named?.trim() || '';
}

function cleanText(text: string): string {
  return text.replace(/\r/g, '').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

function hostnameOf(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return '';
  }
}

function escapeAttr(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}
