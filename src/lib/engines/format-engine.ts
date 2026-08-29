import { format as formatSQLCode } from 'sql-formatter';

// SQL Formatter
export function formatSQL(sql: string, dialect = 'sql'): string {
  try {
    return formatSQLCode(sql, {
      language: dialect as any,
      tabWidth: 2,
      keywordCase: 'upper',
      linesBetweenQueries: 2,
    });
  } catch {
    return sql;
  }
}

export function minifySQL(sql: string): string {
  return sql
    .replace(/--.*$/gm, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// HTML Formatter / Minifier
export function formatHTML(html: string): string {
  let formatted = '';
  let indent = 0;
  const tab = '  ';
  html
    .replace(/>\s*</g, '><')
    .split(/(<[^>]+>)/g)
    .filter(Boolean)
    .forEach((element) => {
      if (element.match(/^<!/)) {
        formatted += element + '\n';
      } else if (element.match(/^<\//)) {
        indent = Math.max(0, indent - 1);
        formatted += tab.repeat(indent) + element + '\n';
      } else if (element.match(/^<[^>]+\/>/)) {
        formatted += tab.repeat(indent) + element + '\n';
      } else if (element.match(/^<[a-zA-Z]/)) {
        formatted += tab.repeat(indent) + element + '\n';
        if (!element.match(/^<(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)/i)) {
          indent++;
        }
      } else {
        const text = element.trim();
        if (text) {
          formatted += tab.repeat(indent) + text + '\n';
        }
      }
    });
  return formatted.trim();
}

export function minifyHTML(html: string): string {
  return html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\s+/g, ' ')
    .replace(/>\s+</g, '><')
    .trim();
}

// CSS Formatter / Minifier
export function formatCSS(css: string): string {
  return css
    .replace(/\s*\{\s*/g, ' {\n  ')
    .replace(/\s*;\s*/g, ';\n  ')
    .replace(/\s*\}\s*/g, '\n}\n\n')
    .replace(/\n\s*\n/g, '\n')
    .trim();
}

export function minifyCSS(css: string): string {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}:;,])\s*/g, '$1')
    .replace(/;\}/g, '}')
    .trim();
}

// JS / Code Formatter helper
export function formatCode(code: string, language: string): string {
  let indent = 0;
  const tab = '  ';
  const expanded = code
    .replace(/([{};])/g, '$1\n')
    .replace(/\n+/g, '\n');
  const lines = expanded.split('\n');
  const result: string[] = [];

  for (let line of lines) {
    line = line.trim();
    if (!line) continue;
    if (line.startsWith('}') || line.startsWith(']') || line.startsWith(')')) {
      indent = Math.max(0, indent - 1);
    }
    result.push(tab.repeat(indent) + line);
    if ((line.endsWith('{') || line.endsWith('[') || line.endsWith(':')) && !line.startsWith('//')) {
      indent++;
    }
  }
  return result.join('\n');
}

export function minifyJS(code: string): string {
  return code
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/.*$/gm, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};,:()\[\]])\s*/g, '$1')
    .trim();
}

export function formatXML(xml: string): string {
  return formatHTML(xml);
}

export function minifyXML(xml: string): string {
  return minifyHTML(xml);
}

export function jsEvalEncode(code: string): string {
  return `eval(unescape("${jsEscapeCompat(code)}"));`;
}

export function jsEvalDecode(code: string): string {
  const wrapped = code.match(/unescape\(\s*["']([\s\S]*?)["']\s*\)/);
  const payload = wrapped ? wrapped[1] : code;
  return jsUnescapeCompat(payload);
}

export function obfuscateJs(code: string): string {
  const codes = Array.from(code).map((c) => c.charCodeAt(0));
  return `eval(String.fromCharCode(${codes.join(',')}))`;
}

function jsEscapeCompat(text: string): string {
  return text.replace(/[^\w@*+\-./]/g, (c) => {
    const code = c.charCodeAt(0);
    return code < 256
      ? '%' + code.toString(16).toUpperCase().padStart(2, '0')
      : '%u' + code.toString(16).toUpperCase().padStart(4, '0');
  });
}

function jsUnescapeCompat(text: string): string {
  return text
    .replace(/%u([0-9a-fA-F]{4})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/%([0-9a-fA-F]{2})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
}

export function htmlToUbb(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n')
    .replace(/<p[^>]*>/gi, '')
    .replace(/<(b|strong)>([\s\S]*?)<\/\1>/gi, '[b]$2[/b]')
    .replace(/<(i|em)>([\s\S]*?)<\/\1>/gi, '[i]$2[/i]')
    .replace(/<u>([\s\S]*?)<\/u>/gi, '[u]$1[/u]')
    .replace(/<a\s+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, '[url=$1]$2[/url]')
    .replace(/<img\s+src="([^"]+)"[^>]*>/gi, '[img]$1[/img]')
    .replace(/<[^>]+>/g, '')
    .trim();
}

export function ubbToHtml(ubb: string): string {
  return ubb
    .replace(/\[b\]([\s\S]*?)\[\/b\]/gi, '<b>$1</b>')
    .replace(/\[i\]([\s\S]*?)\[\/i\]/gi, '<i>$1</i>')
    .replace(/\[u\]([\s\S]*?)\[\/u\]/gi, '<u>$1</u>')
    .replace(/\[url=([^\]]+)\]([\s\S]*?)\[\/url\]/gi, '<a href="$1">$2</a>')
    .replace(/\[img\]([\s\S]*?)\[\/img\]/gi, '<img src="$1" />')
    .replace(/\n/g, '<br />');
}

export function stripHtmlTags(html: string): string {
  return html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, '').trim();
}

export function htmlToJsp(html: string): string {
  return html
    .split('\n')
    .map((l) => `out.println("${l.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}");`)
    .join('\n');
}

// HTML <-> JS
export function htmlToJs(html: string, mode: 'documentWrite' | 'stringConcat' = 'documentWrite'): string {
  const lines = html.split('\n');
  if (mode === 'documentWrite') {
    return lines.map((l) => `document.writeln("${l.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}");`).join('\n');
  } else {
    return 'var html = ' + lines.map((l, idx) => `"${l.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"` + (idx === lines.length - 1 ? ';' : ' + \n')).join('');
  }
}

export function jsToHtml(js: string): string {
  return js
    .replace(/document\.write(ln)?\s*\(\s*["']([\s\S]*?)["']\s*\);?/g, '$2')
    .replace(/var\s+\w+\s*=\s*/g, '')
    .replace(/["']\s*\+\s*\n?\s*["']/g, '\n')
    .replace(/^["']|["'];?$/g, '')
    .replace(/\\"/g, '"')
    .replace(/\\'/g, "'")
    .replace(/\\\\/g, '\\');
}

// HTML Entities Escape / Unescape
export function htmlEscape(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function htmlUnescape(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&#39;/g, "'");
}

// HTML to C# / JSP / PHP / ASP / Perl
export function htmlToCSharp(html: string): string {
  const lines = html.split('\n');
  return `StringBuilder sb = new StringBuilder();\n` + lines.map((l) => `sb.AppendLine("${l.replace(/"/g, '""')}");`).join('\n');
}

export function htmlToPHP(html: string): string {
  const lines = html.split('\n');
  return `<?php\n` + lines.map((l) => `echo "${l.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\$/g, '\\$')}\\n";`).join('\n') + `\n?>`;
}

export function htmlToASP(html: string): string {
  const lines = html.split('\n');
  return lines.map((l) => `Response.Write "${l.replace(/"/g, '""')}" & vbCrLf`).join('\n');
}

export function htmlToPerl(html: string): string {
  const lines = html.split('\n');
  return lines.map((l) => `print "${l.replace(/"/g, '\\"').replace(/\$/g, '\\$')}\\n";`).join('\n');
}

// HTML <-> Markdown
export function htmlToMarkdown(html: string): string {
  return html
    .replace(/<h1>(.*?)<\/h1>/gi, '# $1\n\n')
    .replace(/<h2>(.*?)<\/h2>/gi, '## $1\n\n')
    .replace(/<h3>(.*?)<\/h3>/gi, '### $1\n\n')
    .replace(/<h4>(.*?)<\/h4>/gi, '#### $1\n\n')
    .replace(/<p>(.*?)<\/p>/gi, '$1\n\n')
    .replace(/<b>(.*?)<\/b>|<strong>(.*?)<\/strong>/gi, '**$1$2**')
    .replace(/<i>(.*?)<\/i>|<em>(.*?)<\/em>/gi, '*$1$2*')
    .replace(/<code>(.*?)<\/code>/gi, '`$1`')
    .replace(/<pre><code>([\s\S]*?)<\/code><\/pre>/gi, '```\n$1\n```\n')
    .replace(/<a\s+href="([^"]+)"[^>]*>(.*?)<\/a>/gi, '[$2]($1)')
    .replace(/<img\s+src="([^"]+)"[^>]*alt="([^"]*)"[^>]*>/gi, '![$2]($1)')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<hr\s*\/?>/gi, '\n---\n')
    .replace(/<[^>]+>/g, '')
    .trim();
}

export function markdownToHtml(md: string): string {
  return md
    .replace(/^# (.*$)/gim, '<h1>$1</h1>')
    .replace(/^## (.*$)/gim, '<h2>$1</h2>')
    .replace(/^### (.*$)/gim, '<h3>$1</h3>')
    .replace(/^\> (.*$)/gim, '<blockquote>$1</blockquote>')
    .replace(/\*\*(.*?)\*\*/gim, '<b>$1</b>')
    .replace(/\*(.*?)\*/gim, '<i>$1</i>')
    .replace(/`([^`]+)`/gim, '<code>$1</code>')
    .replace(/!\[(.*?)\]\((.*?)\)/gim, '<img alt="$1" src="$2" />')
    .replace(/\[(.*?)\]\((.*?)\)/gim, '<a href="$2">$1</a>')
    .replace(/\n$/gim, '<br />');
}

// .htaccess to Nginx Rewrite Rule Converter
export function htaccessToNginx(htaccess: string): string {
  const lines = htaccess.split('\n');
  const result: string[] = ['# Nginx Rewrite Rules'];

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('#') || !trimmed) continue;
    if (trimmed.startsWith('RewriteEngine')) continue;

    const matchRule = trimmed.match(/^RewriteRule\s+([^ ]+)\s+([^ ]+)(\s+\[(.*)\])?/i);
    if (matchRule) {
      let pattern = matchRule[1];
      let target = matchRule[2];
      const flags = matchRule[4] || '';

      if (pattern.startsWith('^')) pattern = pattern.slice(1);
      if (pattern.endsWith('$')) pattern = pattern.slice(0, -1);

      let flagStr = 'last;';
      if (flags.includes('R=301') || flags.includes('permanent')) flagStr = 'permanent;';
      else if (flags.includes('R') || flags.includes('redirect')) flagStr = 'redirect;';
      else if (flags.includes('F')) flagStr = 'forbidden;';

      target = target.replace(/\$(\d+)/g, '$$$1');
      result.push(`rewrite ^/${pattern}$ /${target} ${flagStr}`);
    }
  }

  return result.join('\n');
}

// Regex Code Snippets Generator
export function generateRegexCode(pattern: string, flags: string): Record<string, string> {
  return {
    javascript: `const regex = /${pattern}/${flags};\nconst str = 'test string';\nconst match = str.match(regex);\nconsole.log(match);`,
    python: `import re\n\npattern = r'${pattern}'\ntext = 'test string'\nmatch = re.search(pattern, text)\nif match:\n    print(match.group(0))`,
    golang: `package main\n\nimport (\n\t"fmt"\n\t"regexp"\n)\n\nfunc main() {\n\tre := regexp.MustCompile(\`${pattern}\`)\n\tfmt.Println(re.FindString("test string"))\n}`,
    java: `import java.util.regex.*;\n\npublic class RegexTest {\n    public static void main(String[] args) {\n        Pattern pattern = Pattern.compile("${pattern.replace(/\\/g, '\\\\')}");\n        Matcher matcher = pattern.matcher("test string");\n        while (matcher.find()) {\n            System.out.println(matcher.group());\n        }\n    }\n}`,
    php: `<?php\n$pattern = '/${pattern}/${flags}';\n$text = 'test string';\nif (preg_match($pattern, $text, $matches)) {\n    print_r($matches);\n}\n?>`,
    csharp: `using System;\nusing System.Text.RegularExpressions;\n\nclass Program {\n    static void Main() {\n        string pattern = @"${pattern}";\n        string input = "test string";\n        Match match = Regex.Match(input, pattern);\n        if (match.Success) {\n            Console.WriteLine(match.Value);\n        }\n    }\n}`,
  };
}
