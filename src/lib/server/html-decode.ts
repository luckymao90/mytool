import iconv from 'iconv-lite';

export function decodeHtmlBuffer(buffer: Buffer, contentType: string): string {
  let charset = '';
  const fromHeader = contentType.match(/charset\s*=\s*["']?([^"'`;\s]+)/i);
  if (fromHeader) charset = fromHeader[1].trim();

  if (!charset) {
    const head = buffer.subarray(0, 4096).toString('latin1');
    const meta = head.match(/charset\s*=\s*["']?([^"'`\s;>]+)/i);
    if (meta) charset = meta[1].trim();
  }

  const encoding = normalizeCharset(charset);
  if (encoding !== 'utf-8' && iconv.encodingExists(encoding)) {
    return iconv.decode(buffer, encoding);
  }
  return buffer.toString('utf8');
}

function normalizeCharset(cs: string): string {
  const value = cs.toLowerCase().replace(/_/g, '-');
  if (!value || value === 'utf8' || value === 'utf-8' || value === 'us-ascii' || value === 'ascii') {
    return 'utf-8';
  }
  if (value === 'gb2312' || value === 'gb-2312' || value === 'windows-936' || value === 'cp936') {
    return 'gbk';
  }
  return value;
}
