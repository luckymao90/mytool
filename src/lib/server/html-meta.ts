import { parseHTML } from 'linkedom';
import { fetchPublicUrl } from './fetch-public';
import { decodeHtmlBuffer } from './html-decode';
import { normalizeHttpUrl } from './net-utils';

export interface SeoMetaResult {
  url: string;
  finalUrl: string;
  status: number;
  title: string;
  titleLength: number;
  description: string;
  descriptionLength: number;
  keywords: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  h1: string;
  contentType: string;
  server: string;
  contentLengthBytes: number;
}

export async function extractSeoMeta(input: string): Promise<SeoMetaResult> {
  const requested = normalizeHttpUrl(input);
  const fetched = await fetchPublicUrl(requested.href);
  const html = decodeHtmlBuffer(fetched.buffer, fetched.contentType);
  const window = parseHTML(html);
  const document = window.document;

  const title = textOf(document.querySelector('title')) || attr(document, 'meta[property="og:title"]', 'content');
  const description =
    attr(document, 'meta[name="description"]', 'content') ||
    attr(document, 'meta[property="og:description"]', 'content');
  const keywords = attr(document, 'meta[name="keywords"]', 'content');
  const canonical = attr(document, 'link[rel="canonical"]', 'href');
  const h1 = textOf(document.querySelector('h1'));

  return {
    url: requested.href,
    finalUrl: fetched.finalUrl,
    status: fetched.status,
    title,
    titleLength: title.length,
    description,
    descriptionLength: description.length,
    keywords,
    canonical,
    ogTitle: attr(document, 'meta[property="og:title"]', 'content'),
    ogDescription: attr(document, 'meta[property="og:description"]', 'content'),
    h1,
    contentType: fetched.contentType,
    server: fetched.headers.get('server') || '',
    contentLengthBytes: fetched.buffer.length,
  };
}

function attr(document: { querySelector: (s: string) => { getAttribute: (n: string) => string | null } | null }, selector: string, name: string): string {
  return document.querySelector(selector)?.getAttribute(name)?.trim() || '';
}

function textOf(node: { textContent?: string | null } | null): string {
  return node?.textContent?.replace(/\s+/g, ' ').trim() || '';
}
