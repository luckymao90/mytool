'use client';

import React, { useState, useEffect } from 'react';
import { CopyButton } from '../shared/CopyButton';
import { Sparkles, Trash2, AlertCircle } from 'lucide-react';
import { ToolMetadata, VISIBLE_TOOLS } from '@/config/tools.config';
import * as JsonEngine from '@/lib/engines/json-engine';
import * as CryptoEngine from '@/lib/engines/crypto-engine';
import * as FormatEngine from '@/lib/engines/format-engine';
import * as TextEngine from '@/lib/engines/text-engine';

interface GenericToolWorkspaceProps {
  tool: ToolMetadata;
}

function ActionBtn({
  primary,
  onClick,
  children,
}: {
  primary?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        primary
          ? 'px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm flex items-center gap-1.5'
          : 'px-3.5 py-1.5 rounded-lg text-xs font-medium bg-card border border-border hover:bg-muted text-foreground transition-colors'
      }
    >
      {primary && <Sparkles className="w-3.5 h-3.5" />}
      {children}
    </button>
  );
}

function KeyField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground mr-2">
      <span>密钥:</span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="px-2.5 py-1 rounded-md bg-muted border border-border text-foreground font-mono text-xs w-44"
        placeholder="输入加密密钥"
      />
    </div>
  );
}

const SAMPLE_JSON =
  '{"name":"DevTools","version":"1.0.0","features":["JSON","Crypto","Format","Text"],"author":{"name":"Coffee","github":"luckymao90"}}';
const SAMPLE_HTML = '<div class="container"><h1 class="title">DevTools</h1><p>Modern <b>developer</b> tools</p></div>';
const SAMPLE_JS = 'function hello(name){if(!name){return;}console.log("hi "+name);}\nhello("DevTools");';

export function GenericToolWorkspace({ tool }: GenericToolWorkspaceProps) {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [secretKey, setSecretKey] = useState('1234567890123456');
  const [error, setError] = useState<string | null>(null);
  const [findText, setFindText] = useState('DevTools');
  const [replaceText, setReplaceText] = useState('工具箱');

  useEffect(() => {
    void loadSampleData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tool.id]);

  const setResult = (value: string) => {
    setOutput(value);
  };

  const applyEngine = (res: { success: boolean; result: string; error?: string }) => {
    if (!res.success) setError(res.error || '处理失败');
    else setResult(res.result);
  };

  const loadSampleData = async () => {
    setError(null);
    const id = tool.id;

    const jsonPretty = JsonEngine.formatJSON(SAMPLE_JSON).result;
    const htmlPretty = FormatEngine.formatHTML(SAMPLE_HTML);

    switch (id) {
      case 'json':
      case 'jsonzip':
      case 'jsonudview':
      case 'jsonlrview':
        setInput(SAMPLE_JSON);
        setResult(jsonPretty);
        return;
      case 'json2go': {
        const jsonForGo = '{"id":1001,"title":"Hello World","published":true,"tags":["go","dev"],"user":{"name":"Alice","email":"alice@example.com"}}';
        setInput(jsonForGo);
        setResult(JsonEngine.jsonToGo(jsonForGo).result);
        return;
      }
      case 'json2java': {
        const jsonForJava = '{"orderId":"ORD998","totalAmount":199.5,"isPaid":true,"items":[{"name":"Coffee Cup","price":25.0}]}';
        setInput(jsonForJava);
        setResult(JsonEngine.jsonToJava(jsonForJava).result);
        return;
      }
      case 'json2cs': {
        const jsonForCs = '{"userId":101,"username":"developer","isActive":true,"roles":["admin","editor"]}';
        setInput(jsonForCs);
        setResult(JsonEngine.jsonToCSharp(jsonForCs).result);
        return;
      }
      case 'sql2java': {
        const sampleSql =
          'CREATE TABLE `user_info` (\n  `id` bigint(20) NOT NULL,\n  `username` varchar(50) NOT NULL,\n  `email` varchar(100) DEFAULT NULL,\n  `created_at` datetime NOT NULL,\n  `is_active` tinyint(1) DEFAULT 1\n);';
        setInput(sampleSql);
        setResult(JsonEngine.sqlToJava(sampleSql).result);
        return;
      }
      case 'json2yaml': {
        const jsonForYaml = '{"app":"nextjs","port":3000,"database":{"host":"localhost","port":5432}}';
        setInput(jsonForYaml);
        setResult(JsonEngine.jsonToYaml(jsonForYaml).result);
        return;
      }
      case 'json2xml': {
        setInput(SAMPLE_JSON);
        applyEngine(await JsonEngine.jsonToXml(SAMPLE_JSON));
        return;
      }
      case 'json2get': {
        const sample = '{"page":1,"size":20,"keyword":"json"}';
        setInput(sample);
        applyEngine(JsonEngine.jsonToGetParams(sample));
        return;
      }
      case 'json2excel': {
        const sample = '[{"name":"Alice","age":25,"city":"Beijing"},{"name":"Bob","age":30,"city":"Shanghai"}]';
        setInput(sample);
        applyEngine(JsonEngine.jsonToCsv(sample));
        return;
      }
      case 'excel2json': {
        const csvSample = 'name,age,city\nAlice,25,Beijing\nBob,30,Shanghai\nCharlie,28,Shenzhen';
        setInput(csvSample);
        applyEngine(JsonEngine.csvToJson(csvSample));
        return;
      }
      case 'md5': {
        const md5Sample = 'Hello World 2026';
        setInput(md5Sample);
        const md5Res = CryptoEngine.md5Encrypt(md5Sample);
        setResult(`32位小写: ${md5Res.md5_32_lower}\n32位大写: ${md5Res.md5_32_upper}\n16位小写: ${md5Res.md5_16_lower}\n16位大写: ${md5Res.md5_16_upper}`);
        return;
      }
      case 'allencrypt':
      case 'shaencrypt': {
        const hashSample = 'DevTools 2026';
        setInput(hashSample);
        const hashes = CryptoEngine.allHash(hashSample);
        setResult(Object.entries(hashes).map(([k, v]) => `${k.toUpperCase().padEnd(10)} : ${v}`).join('\n'));
        return;
      }
      case 'base64': {
        const b64Sample = '欢迎使用 DevTools 开发者全能工具箱！';
        setInput(b64Sample);
        setResult(CryptoEngine.base64Encode(b64Sample));
        return;
      }
      case 'aesencrypt':
      case 'deencrypt': {
        const aesSample = 'Secret sensitive data payload 2026';
        setInput(aesSample);
        setResult(CryptoEngine.aesEncrypt(aesSample, secretKey));
        return;
      }
      case 'desencrypt': {
        const sample = 'Secret sensitive data payload 2026';
        setInput(sample);
        setResult(CryptoEngine.desEncrypt(sample, secretKey));
        return;
      }
      case 'tripledes': {
        const sample = 'Secret sensitive data payload 2026';
        setInput(sample);
        setResult(CryptoEngine.tripleDesEncrypt(sample, secretKey));
        return;
      }
      case 'rc4encrypt': {
        const sample = 'Secret sensitive data payload 2026';
        setInput(sample);
        setResult(CryptoEngine.rc4Encrypt(sample, secretKey));
        return;
      }
      case 'rabbitencrypt': {
        const sample = 'Secret sensitive data payload 2026';
        setInput(sample);
        setResult(CryptoEngine.rabbitEncrypt(sample, secretKey));
        return;
      }
      case 'uuid':
        setInput('');
        setResult(CryptoEngine.generateUUID(5, false, true).join('\n'));
        return;
      case 'guid':
        setInput('');
        setResult(CryptoEngine.generateGUID(5, true).join('\n'));
        return;
      case 'password':
        setInput('');
        setResult(
          CryptoEngine.generatePassword({ length: 16, useUpper: true, useLower: true, useNumbers: true, useSymbols: true, count: 5 }).join('\n')
        );
        return;
      case 'morse': {
        const morseSample = 'SOS HELLO WORLD';
        setInput(morseSample);
        setResult(CryptoEngine.morseEncode(morseSample));
        return;
      }
      case 'htpasswd': {
        const sample = 'admin:password123';
        setInput(sample);
        setResult(CryptoEngine.generateHtpasswd('admin', 'password123'));
        return;
      }
      case 'ip2long': {
        const sample = '192.168.1.1';
        setInput(sample);
        setResult(String(CryptoEngine.ipToLong(sample)));
        return;
      }
      case 'urlcode': {
        const sample = 'https://mytool-psi.vercel.app/json?q=hello';
        setInput(sample);
        setResult(CryptoEngine.urlHexEncode(sample));
        return;
      }
      case 'urlthunder': {
        const sample = 'https://example.com/file.zip';
        setInput(sample);
        const links = CryptoEngine.thunderUrlEncode(sample);
        setResult(`迅雷:\n${links.thunder}\n\n快车:\n${links.flashget}\n\n旋风:\n${links.qqdl}`);
        return;
      }
      case 'escape': {
        const sample = 'Hello DevTools 你好';
        setInput(sample);
        setResult(TextEngine.jsEscape(sample));
        return;
      }
      case 'urlencode': {
        const sample = 'https://example.com/search?q=咖啡 工具';
        setInput(sample);
        setResult(TextEngine.urlEncode(sample));
        return;
      }
      case 'utf8': {
        const sample = '咖啡工具';
        setInput(sample);
        setResult(`UTF-8 十六进制:\n${TextEngine.utf8ToHex(sample)}\n\nURI 编码:\n${TextEngine.urlEncode(sample)}`);
        return;
      }
      case 'unicode': {
        const sample = 'DevTools 咖啡';
        setInput(sample);
        setResult(TextEngine.unicodeDump(sample));
        return;
      }
      case 'ascii': {
        const sample = 'DevTools';
        setInput(sample);
        setResult(TextEngine.asciiEncode(sample));
        return;
      }
      case 'navtiveunicode': {
        const sample = '咖啡工具';
        setInput(sample);
        setResult(TextEngine.nativeToUnicode(sample));
        return;
      }
      case 'keyboardcode': {
        const sample = 'Aa1\nEnter';
        setInput(sample);
        setResult(TextEngine.describeKeyCodes(sample));
        return;
      }
      case 'unixtime': {
        const now = Date.now();
        setInput(String(Math.floor(now / 1000)));
        const timeRes = TextEngine.formatTimestamp(now, true);
        setResult(`北京时间: ${timeRes.beijing}\nUTC 时间: ${timeRes.utc}\nISO 标准: ${timeRes.iso}\n秒级时间戳: ${timeRes.seconds}\n毫秒时间戳: ${timeRes.milliseconds}`);
        return;
      }
      case 'formatsql':
      case 'formatcsql': {
        const sqlCode = 'select u.id, u.name, o.order_no from users u left join orders o on u.id = o.user_id where u.status = 1 and o.amount > 100 order by o.created_at desc;';
        setInput(sqlCode);
        setResult(FormatEngine.formatSQL(sqlCode));
        return;
      }
      case 'formathtml':
        setInput(SAMPLE_HTML);
        setResult(htmlPretty);
        return;
      case 'formatcss': {
        const cssCode = '.btn{display:inline-block;padding:8px 16px;background:#3b82f6;color:#fff;border-radius:8px;}';
        setInput(cssCode);
        setResult(FormatEngine.formatCSS(cssCode));
        return;
      }
      case 'formatxml': {
        const xml = '<?xml version="1.0"?><root><user id="1"><name>Alice</name><city>Beijing</city></user></root>';
        setInput(xml);
        setResult(FormatEngine.formatXML(xml));
        return;
      }
      case 'formatjs':
      case 'formatphp':
      case 'formatjava':
      case 'formatcs':
      case 'formatc':
      case 'formatcpp':
      case 'formatpy':
      case 'formatruby':
      case 'formatperl':
      case 'formatvbs': {
        const samples: Record<string, string> = {
          formatjs: SAMPLE_JS,
          formatphp: '<?php function hello($name){if(!$name){return;}echo "hi ".$name;} hello("DevTools");',
          formatjava: 'public class Hello{public static void main(String[] args){if(args.length>0){System.out.println(args[0]);}} }',
          formatcs: 'class Hello{static void Main(string[] args){if(args.Length>0){Console.WriteLine(args[0]);}}}',
          formatc: 'int main(){if(1){printf("hi");}return 0;}',
          formatcpp: 'int main(){if(true){std::cout<<"hi";}return 0;}',
          formatpy: 'def hello(name):\n    if not name:\n        return\n    print(f"hi {name}")\nhello("DevTools")',
          formatruby: 'def hello(name)\n  return unless name\n  puts "hi #{name}"\nend',
          formatperl: 'sub hello { my ($name)=@_; return unless $name; print "hi $name\\n"; }',
          formatvbs: 'Sub Hello(name)\nIf name <> "" Then\nWScript.Echo "hi " & name\nEnd If\nEnd Sub',
        };
        const code = samples[id] || SAMPLE_JS;
        setInput(code);
        setResult(FormatEngine.formatCode(code, 'javascript'));
        return;
      }
      case 'endecodejs':
        setInput(SAMPLE_JS);
        setResult(FormatEngine.jsEvalEncode(SAMPLE_JS));
        return;
      case 'confundirjs':
        setInput(SAMPLE_JS);
        setResult(FormatEngine.obfuscateJs(SAMPLE_JS));
        return;
      case 'html2js':
      case 'htmloutjs':
        setInput(SAMPLE_HTML);
        setResult(FormatEngine.htmlToJs(SAMPLE_HTML));
        return;
      case 'htmlescape':
        setInput(SAMPLE_HTML);
        setResult(FormatEngine.htmlEscape(SAMPLE_HTML));
        return;
      case 'html2cj':
        setInput(SAMPLE_HTML);
        setResult(FormatEngine.htmlToCSharp(SAMPLE_HTML) + '\n\n// JSP\n' + FormatEngine.htmlToJsp(SAMPLE_HTML));
        return;
      case 'html2php':
        setInput(SAMPLE_HTML);
        setResult(FormatEngine.htmlToPHP(SAMPLE_HTML));
        return;
      case 'html2all':
        setInput(SAMPLE_HTML);
        setResult(`' ASP\n${FormatEngine.htmlToASP(SAMPLE_HTML)}\n\n# Perl\n${FormatEngine.htmlToPerl(SAMPLE_HTML)}`);
        return;
      case 'html2ubb':
        setInput(SAMPLE_HTML);
        setResult(FormatEngine.htmlToUbb(SAMPLE_HTML));
        return;
      case 'htmlmarkdown':
        setInput(SAMPLE_HTML);
        setResult(FormatEngine.htmlToMarkdown(SAMPLE_HTML));
        return;
      case 'formatfilter':
        setInput(SAMPLE_HTML);
        setResult(FormatEngine.stripHtmlTags(SAMPLE_HTML));
        return;
      case 'htaccess2nginx': {
        const sample = 'RewriteEngine On\nRewriteRule ^blog/(.*)$ index.php?post=$1 [L]\nRewriteRule ^about$ about.html [R=301,L]';
        setInput(sample);
        setResult(FormatEngine.htaccessToNginx(sample));
        return;
      }
      case 'pinyin': {
        const pinyinText = '咖啡的编程工具小站，简单高效。';
        setInput(pinyinText);
        setResult(TextEngine.convertPinyin(pinyinText, 'tone'));
        return;
      }
      case 'jianfan': {
        const jianfanText = '憂鬱的臺灣烏龜在繁體中文與簡體中文之間轉換。';
        setInput(jianfanText);
        setResult(TextEngine.convertChinese(jianfanText, false));
        return;
      }
      case 'autoformat': {
        const articleText = '这是第一段文字，没有缩进。\n这是第二段文字内容。\n\n\n这是第三段文字。';
        setInput(articleText);
        setResult(TextEngine.autoFormatArticle(articleText));
        return;
      }
      case 'camelcase': {
        const caseText = 'user_account_balance\norder_item_list\ncreate_time';
        setInput(caseText);
        setResult(caseText.split('\n').map((l) => TextEngine.convertCase(l, 'camel')).join('\n'));
        return;
      }
      case 'rmbdaxie':
        setInput('1234567.89');
        setResult(TextEngine.rmbToCapital('1234567.89'));
        return;
      case 'txtcount': {
        const countTextSample = `DevTools 是一款极简现代的开发者工具箱，拥有 ${VISIBLE_TOOLS.length} 款好用的在线工具。`;
        setInput(countTextSample);
        const stats = TextEngine.countText(countTextSample);
        setResult(
          `总字符数: ${stats.totalChars}\n中文字数: ${stats.chineseChars}\n英文单词: ${stats.englishWords}\n数字个数: ${stats.numbers}\n总行数: ${stats.lines}\n字节大小: ${stats.bytes} 字节\n预估阅读时间: 约 ${stats.readingTimeMinutes} 分钟`
        );
        return;
      }
      case 'hexconvert':
        setInput('255');
        setResult(
          `2 进制: ${TextEngine.convertBase('255', 10, 2)}\n8 进制: ${TextEngine.convertBase('255', 10, 8)}\n10 进制: 255\n16 进制: ${TextEngine.convertBase('255', 10, 16).toUpperCase()}\n32 进制: ${TextEngine.convertBase('255', 10, 32)}\n62 进制: ${TextEngine.convertBase('255', 10, 62)}`
        );
        return;
      case 'hexrgb': {
        setInput('#6366f1');
        const rgb = TextEngine.hexToRgb('#6366f1');
        setResult(`HEX: #6366F1\nRGB: rgb(${rgb?.r}, ${rgb?.g}, ${rgb?.b})\nRGBA: rgba(${rgb?.r}, ${rgb?.g}, ${rgb?.b}, 1.0)`);
        return;
      }
      case 'txtreplace': {
        const sample = '欢迎使用 DevTools，DevTools 让开发更高效。';
        setFindText('DevTools');
        setReplaceText('工具箱');
        setInput(sample);
        setResult(TextEngine.replaceAllText(sample, 'DevTools', '工具箱'));
        return;
      }
      case 'shupai': {
        const sample = '春江潮水连海平，海上明月共潮生。';
        setInput(sample);
        setResult(TextEngine.verticalText(sample, 8));
        return;
      }
      case 'textflip': {
        const sample = '第一行文字\n第二行文字\n第三行文字';
        setInput(sample);
        setResult(TextEngine.flipText(sample, 'full'));
        return;
      }
      case 'quchong': {
        const sample = 'apple\nbanana\napple\ncherry\nbanana\ndate';
        setInput(sample);
        setResult(TextEngine.deduplicateLines(sample, 'asc'));
        return;
      }
      case 'zipstringtext': {
        const sample = 'Hello   DevTools\n\n  多   余  空格';
        setInput(sample);
        setResult(TextEngine.zipString(sample, 'spaces'));
        return;
      }
      case 'quanbaojiao': {
        const sample = 'Hello １２３ ABC';
        setInput(sample);
        setResult(TextEngine.fullToHalf(sample));
        return;
      }
      case 'enlower': {
        const sample = 'Hello DevTools World';
        setInput(sample);
        setResult(sample.toLowerCase());
        return;
      }
      default:
        setInput('');
        setResult('');
    }
  };

  const handleExecute = async (actionType: string) => {
    setError(null);
    try {
      switch (actionType) {
        case 'json_format':
          applyEngine(JsonEngine.formatJSON(input));
          break;
        case 'json_minify':
          applyEngine(JsonEngine.minifyJSON(input));
          break;
        case 'json_escape':
          setResult(JsonEngine.escapeJSON(input));
          break;
        case 'json_unescape':
          setResult(JsonEngine.unescapeJSON(input));
          break;
        case 'json_to_go':
          applyEngine(JsonEngine.jsonToGo(input));
          break;
        case 'json_to_java':
          applyEngine(JsonEngine.jsonToJava(input));
          break;
        case 'json_to_cs':
          applyEngine(JsonEngine.jsonToCSharp(input));
          break;
        case 'json_to_yaml':
          applyEngine(JsonEngine.jsonToYaml(input));
          break;
        case 'yaml_to_json':
          applyEngine(JsonEngine.yamlToJson(input));
          break;
        case 'json_to_xml':
          applyEngine(await JsonEngine.jsonToXml(input));
          break;
        case 'xml_to_json':
          applyEngine(await JsonEngine.xmlToJson(input));
          break;
        case 'json_to_get':
          applyEngine(JsonEngine.jsonToGetParams(input));
          break;
        case 'get_to_json':
          applyEngine(JsonEngine.getParamsToJson(input));
          break;
        case 'json_to_csv':
          applyEngine(JsonEngine.jsonToCsv(input));
          break;
        case 'csv_to_json':
          applyEngine(JsonEngine.csvToJson(input));
          break;
        case 'sql_to_java':
          applyEngine(JsonEngine.sqlToJava(input));
          break;
        case 'md5': {
          const md5Res = CryptoEngine.md5Encrypt(input);
          setResult(`32位小写: ${md5Res.md5_32_lower}\n32位大写: ${md5Res.md5_32_upper}\n16位小写: ${md5Res.md5_16_lower}\n16位大写: ${md5Res.md5_16_upper}`);
          break;
        }
        case 'all_hash': {
          const allH = CryptoEngine.allHash(input);
          setResult(Object.entries(allH).map(([k, v]) => `${k.toUpperCase().padEnd(10)} : ${v}`).join('\n'));
          break;
        }
        case 'base64_encode':
          setResult(CryptoEngine.base64Encode(input));
          break;
        case 'base64_decode':
          applyEngine(CryptoEngine.base64Decode(input));
          break;
        case 'aes_encrypt':
          setResult(CryptoEngine.aesEncrypt(input, secretKey));
          break;
        case 'aes_decrypt':
          applyEngine(CryptoEngine.aesDecrypt(input, secretKey));
          break;
        case 'des_encrypt':
          setResult(CryptoEngine.desEncrypt(input, secretKey));
          break;
        case 'des_decrypt':
          applyEngine(CryptoEngine.desDecrypt(input, secretKey));
          break;
        case 'triple_encrypt':
          setResult(CryptoEngine.tripleDesEncrypt(input, secretKey));
          break;
        case 'triple_decrypt':
          applyEngine(CryptoEngine.tripleDesDecrypt(input, secretKey));
          break;
        case 'rc4_encrypt':
          setResult(CryptoEngine.rc4Encrypt(input, secretKey));
          break;
        case 'rc4_decrypt':
          applyEngine(CryptoEngine.rc4Decrypt(input, secretKey));
          break;
        case 'rabbit_encrypt':
          setResult(CryptoEngine.rabbitEncrypt(input, secretKey));
          break;
        case 'rabbit_decrypt':
          applyEngine(CryptoEngine.rabbitDecrypt(input, secretKey));
          break;
        case 'gen_uuid':
          setResult(CryptoEngine.generateUUID(10, false, true).join('\n'));
          break;
        case 'gen_guid':
          setResult(CryptoEngine.generateGUID(10, true).join('\n'));
          break;
        case 'gen_password':
          setResult(
            CryptoEngine.generatePassword({ length: 16, useUpper: true, useLower: true, useNumbers: true, useSymbols: true, count: 10 }).join('\n')
          );
          break;
        case 'morse_encode':
          setResult(CryptoEngine.morseEncode(input));
          break;
        case 'morse_decode':
          setResult(CryptoEngine.morseDecode(input));
          break;
        case 'htpasswd': {
          const raw = input.trim();
          const [user, pass] = raw.includes(':')
            ? [raw.split(':')[0], raw.slice(raw.indexOf(':') + 1)]
            : raw.split(/\n/).map((s) => s.trim());
          if (!user || !pass) {
            setError('请输入 用户名:密码 或两行（用户名 / 密码）');
            break;
          }
          setResult(CryptoEngine.generateHtpasswd(user, pass));
          break;
        }
        case 'ip_to_long':
          setResult(String(CryptoEngine.ipToLong(input.trim())));
          break;
        case 'long_to_ip':
          setResult(CryptoEngine.longToIp(Number(input.trim())));
          break;
        case 'url_hex':
          setResult(CryptoEngine.urlHexEncode(input));
          break;
        case 'thunder_encode': {
          const links = CryptoEngine.thunderUrlEncode(input.trim());
          setResult(`迅雷:\n${links.thunder}\n\n快车:\n${links.flashget}\n\n旋风:\n${links.qqdl}`);
          break;
        }
        case 'thunder_decode':
          setResult(CryptoEngine.thunderUrlDecode(input.trim()));
          break;
        case 'js_escape':
          setResult(TextEngine.jsEscape(input));
          break;
        case 'js_unescape':
          setResult(TextEngine.jsUnescape(input));
          break;
        case 'url_encode':
          setResult(TextEngine.urlEncode(input));
          break;
        case 'url_decode':
          setResult(TextEngine.urlDecode(input));
          break;
        case 'utf8_hex':
          setResult(`UTF-8 十六进制:\n${TextEngine.utf8ToHex(input)}\n\nURI 编码:\n${TextEngine.urlEncode(input)}`);
          break;
        case 'hex_utf8':
          setResult(TextEngine.hexToUtf8(input));
          break;
        case 'unicode_dump':
          setResult(TextEngine.unicodeDump(input));
          break;
        case 'native_unicode':
          setResult(TextEngine.nativeToUnicode(input));
          break;
        case 'unicode_native':
          setResult(TextEngine.unicodeToNative(input));
          break;
        case 'ascii_encode':
          setResult(TextEngine.asciiEncode(input));
          break;
        case 'ascii_decode':
          setResult(TextEngine.asciiDecode(input));
          break;
        case 'keycodes':
          setResult(TextEngine.describeKeyCodes(input));
          break;
        case 'format_sql':
          setResult(FormatEngine.formatSQL(input));
          break;
        case 'minify_sql':
          setResult(FormatEngine.minifySQL(input));
          break;
        case 'format_html':
          setResult(FormatEngine.formatHTML(input));
          break;
        case 'minify_html':
          setResult(FormatEngine.minifyHTML(input));
          break;
        case 'format_css':
          setResult(FormatEngine.formatCSS(input));
          break;
        case 'minify_css':
          setResult(FormatEngine.minifyCSS(input));
          break;
        case 'format_xml':
          setResult(FormatEngine.formatXML(input));
          break;
        case 'minify_xml':
          setResult(FormatEngine.minifyXML(input));
          break;
        case 'format_code':
          setResult(FormatEngine.formatCode(input, 'javascript'));
          break;
        case 'minify_js':
          setResult(FormatEngine.minifyJS(input));
          break;
        case 'html_escape':
          setResult(FormatEngine.htmlEscape(input));
          break;
        case 'html_unescape':
          setResult(FormatEngine.htmlUnescape(input));
          break;
        case 'html_to_js':
          setResult(FormatEngine.htmlToJs(input));
          break;
        case 'js_to_html':
          setResult(FormatEngine.jsToHtml(input));
          break;
        case 'html_to_md':
          setResult(FormatEngine.htmlToMarkdown(input));
          break;
        case 'md_to_html':
          setResult(FormatEngine.markdownToHtml(input));
          break;
        case 'html_to_ubb':
          setResult(FormatEngine.htmlToUbb(input));
          break;
        case 'ubb_to_html':
          setResult(FormatEngine.ubbToHtml(input));
          break;
        case 'html_to_cs':
          setResult(FormatEngine.htmlToCSharp(input));
          break;
        case 'html_to_jsp':
          setResult(FormatEngine.htmlToJsp(input));
          break;
        case 'html_to_php':
          setResult(FormatEngine.htmlToPHP(input));
          break;
        case 'html_to_asp':
          setResult(FormatEngine.htmlToASP(input));
          break;
        case 'html_to_perl':
          setResult(FormatEngine.htmlToPerl(input));
          break;
        case 'strip_tags':
          setResult(FormatEngine.stripHtmlTags(input));
          break;
        case 'htaccess_to_nginx':
          setResult(FormatEngine.htaccessToNginx(input));
          break;
        case 'js_encode':
          setResult(FormatEngine.jsEvalEncode(input));
          break;
        case 'js_decode':
          setResult(FormatEngine.jsEvalDecode(input));
          break;
        case 'js_obfuscate':
          setResult(FormatEngine.obfuscateJs(input));
          break;
        case 'pinyin':
          setResult(TextEngine.convertPinyin(input, 'tone'));
          break;
        case 'pinyin_none':
          setResult(TextEngine.convertPinyin(input, 'none'));
          break;
        case 's2t':
          setResult(TextEngine.convertChinese(input, true));
          break;
        case 't2s':
          setResult(TextEngine.convertChinese(input, false));
          break;
        case 'autoformat_article':
          setResult(TextEngine.autoFormatArticle(input));
          break;
        case 'count_text': {
          const stats = TextEngine.countText(input);
          setResult(
            `总字符数: ${stats.totalChars}\n中文字数: ${stats.chineseChars}\n英文单词: ${stats.englishWords}\n数字个数: ${stats.numbers}\n总行数: ${stats.lines}\n字节大小: ${stats.bytes} 字节\n预估阅读时间: 约 ${stats.readingTimeMinutes} 分钟`
          );
          break;
        }
        case 'case_camel':
          setResult(input.split('\n').map((l) => TextEngine.convertCase(l, 'camel')).join('\n'));
          break;
        case 'case_snake':
          setResult(input.split('\n').map((l) => TextEngine.convertCase(l, 'snake')).join('\n'));
          break;
        case 'case_kebab':
          setResult(input.split('\n').map((l) => TextEngine.convertCase(l, 'kebab')).join('\n'));
          break;
        case 'case_upper':
          setResult(input.toUpperCase());
          break;
        case 'case_lower':
          setResult(input.toLowerCase());
          break;
        case 'case_title':
          setResult(TextEngine.convertCase(input, 'title'));
          break;
        case 'rmb_capital':
          setResult(TextEngine.rmbToCapital(input));
          break;
        case 'dedup':
          setResult(TextEngine.deduplicateLines(input, 'asc'));
          break;
        case 'flip_full':
          setResult(TextEngine.flipText(input, 'full'));
          break;
        case 'flip_lines':
          setResult(TextEngine.flipText(input, 'lines'));
          break;
        case 'vertical_text':
          setResult(TextEngine.verticalText(input, 12));
          break;
        case 'full_to_half':
          setResult(TextEngine.fullToHalf(input));
          break;
        case 'half_to_full':
          setResult(TextEngine.halfToFull(input));
          break;
        case 'zip_spaces':
          setResult(TextEngine.zipString(input, 'spaces'));
          break;
        case 'zip_all':
          setResult(TextEngine.zipString(input, 'all'));
          break;
        case 'zip_blank':
          setResult(TextEngine.zipString(input, 'blank-lines'));
          break;
        case 'replace_all':
          setResult(TextEngine.replaceAllText(input, findText, replaceText));
          break;
        case 'unixtime': {
          const timeRes = TextEngine.formatTimestamp(input, false);
          setResult(`北京时间: ${timeRes.beijing}\nUTC 时间: ${timeRes.utc}\nISO 标准: ${timeRes.iso}\n秒级时间戳: ${timeRes.seconds}\n毫秒时间戳: ${timeRes.milliseconds}`);
          break;
        }
        case 'hex_convert':
          setResult(
            `2 进制: ${TextEngine.convertBase(input, 10, 2)}\n8 进制: ${TextEngine.convertBase(input, 10, 8)}\n10 进制: ${input}\n16 进制: ${TextEngine.convertBase(input, 10, 16).toUpperCase()}\n32 进制: ${TextEngine.convertBase(input, 10, 32)}\n62 进制: ${TextEngine.convertBase(input, 10, 62)}`
          );
          break;
        case 'rgb_convert': {
          const rgbObj = TextEngine.hexToRgb(input);
          if (rgbObj) {
            setResult(`HEX: ${input.toUpperCase()}\nRGB: rgb(${rgbObj.r}, ${rgbObj.g}, ${rgbObj.b})\nRGBA: rgba(${rgbObj.r}, ${rgbObj.g}, ${rgbObj.b}, 1.0)`);
          } else {
            setError('无效的 HEX 颜色值格式 (例如: #3B82F6)');
          }
          break;
        }
        default:
          setError('当前动作未实现');
      }
    } catch (err: any) {
      setError(err.message || '处理过程中发生错误');
    }
  };

  const run = (action: string) => () => {
    void handleExecute(action);
  };

  const renderActionButtons = () => {
    const id = tool.id;

    if (id === 'json2xml') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('json_to_xml')}>JSON 转 XML</ActionBtn>
          <ActionBtn onClick={run('xml_to_json')}>XML 转 JSON</ActionBtn>
        </div>
      );
    }
    if (id === 'json2get') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('json_to_get')}>JSON 转 GET 参数</ActionBtn>
          <ActionBtn onClick={run('get_to_json')}>GET 参数转 JSON</ActionBtn>
        </div>
      );
    }
    if (id === 'json2excel') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('json_to_csv')}>JSON 转 CSV</ActionBtn>
        </div>
      );
    }
    if (id === 'excel2json') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('csv_to_json')}>CSV 转 JSON</ActionBtn>
        </div>
      );
    }
    if (id === 'sql2java') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('sql_to_java')}>SQL 转 Java 实体类</ActionBtn>
        </div>
      );
    }
    if (id === 'json2yaml') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('json_to_yaml')}>JSON 转 YAML</ActionBtn>
          <ActionBtn onClick={run('yaml_to_json')}>YAML 转 JSON</ActionBtn>
        </div>
      );
    }
    if (id.startsWith('json')) {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('json_format')}>JSON 格式化</ActionBtn>
          <ActionBtn onClick={run('json_minify')}>压缩单行</ActionBtn>
          <ActionBtn onClick={run('json_escape')}>转义双引号</ActionBtn>
          <ActionBtn onClick={run('json_unescape')}>去除转义</ActionBtn>
          <ActionBtn onClick={run('json_to_go')}>转 Go 结构体</ActionBtn>
          <ActionBtn onClick={run('json_to_java')}>转 Java 实体类</ActionBtn>
          <ActionBtn onClick={run('json_to_cs')}>转 C# Model</ActionBtn>
          <ActionBtn onClick={run('json_to_yaml')}>转 YAML</ActionBtn>
        </div>
      );
    }

    if (id === 'md5' || id === 'allencrypt' || id === 'shaencrypt') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('md5')}>MD5 加密 (16/32位)</ActionBtn>
          <ActionBtn onClick={run('all_hash')}>计算全算法散列</ActionBtn>
        </div>
      );
    }
    if (id === 'base64') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('base64_encode')}>Base64 编码</ActionBtn>
          <ActionBtn onClick={run('base64_decode')}>Base64 解码</ActionBtn>
        </div>
      );
    }
    if (id === 'aesencrypt' || id === 'deencrypt') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <KeyField value={secretKey} onChange={setSecretKey} />
          <ActionBtn primary onClick={run('aes_encrypt')}>AES 加密</ActionBtn>
          <ActionBtn onClick={run('aes_decrypt')}>AES 解密</ActionBtn>
        </div>
      );
    }
    if (id === 'desencrypt') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <KeyField value={secretKey} onChange={setSecretKey} />
          <ActionBtn primary onClick={run('des_encrypt')}>DES 加密</ActionBtn>
          <ActionBtn onClick={run('des_decrypt')}>DES 解密</ActionBtn>
        </div>
      );
    }
    if (id === 'tripledes') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <KeyField value={secretKey} onChange={setSecretKey} />
          <ActionBtn primary onClick={run('triple_encrypt')}>3DES 加密</ActionBtn>
          <ActionBtn onClick={run('triple_decrypt')}>3DES 解密</ActionBtn>
        </div>
      );
    }
    if (id === 'rc4encrypt') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <KeyField value={secretKey} onChange={setSecretKey} />
          <ActionBtn primary onClick={run('rc4_encrypt')}>RC4 加密</ActionBtn>
          <ActionBtn onClick={run('rc4_decrypt')}>RC4 解密</ActionBtn>
        </div>
      );
    }
    if (id === 'rabbitencrypt') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <KeyField value={secretKey} onChange={setSecretKey} />
          <ActionBtn primary onClick={run('rabbit_encrypt')}>Rabbit 加密</ActionBtn>
          <ActionBtn onClick={run('rabbit_decrypt')}>Rabbit 解密</ActionBtn>
        </div>
      );
    }
    if (id === 'htpasswd') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('htpasswd')}>生成 htpasswd</ActionBtn>
        </div>
      );
    }
    if (id === 'ip2long') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('ip_to_long')}>IP 转整数</ActionBtn>
          <ActionBtn onClick={run('long_to_ip')}>整数转 IP</ActionBtn>
        </div>
      );
    }
    if (id === 'urlcode') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('url_hex')}>URL 十六进制编码</ActionBtn>
        </div>
      );
    }
    if (id === 'urlthunder') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('thunder_encode')}>转专用链</ActionBtn>
          <ActionBtn onClick={run('thunder_decode')}>还原真实地址</ActionBtn>
        </div>
      );
    }
    if (id === 'escape') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('js_escape')}>Escape 编码</ActionBtn>
          <ActionBtn onClick={run('js_unescape')}>Unescape 解码</ActionBtn>
        </div>
      );
    }
    if (id === 'urlencode') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('url_encode')}>URL 编码</ActionBtn>
          <ActionBtn onClick={run('url_decode')}>URL 解码</ActionBtn>
        </div>
      );
    }
    if (id === 'utf8') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('utf8_hex')}>转 UTF-8 字节</ActionBtn>
          <ActionBtn onClick={run('hex_utf8')}>从十六进制还原</ActionBtn>
        </div>
      );
    }
    if (id === 'unicode') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('unicode_dump')}>查看 Unicode</ActionBtn>
        </div>
      );
    }
    if (id === 'ascii') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('ascii_encode')}>转 ASCII 码</ActionBtn>
          <ActionBtn onClick={run('ascii_decode')}>从 ASCII 码还原</ActionBtn>
        </div>
      );
    }
    if (id === 'navtiveunicode') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('native_unicode')}>转 \\u 编码</ActionBtn>
          <ActionBtn onClick={run('unicode_native')}>还原中文</ActionBtn>
        </div>
      );
    }
    if (id === 'keyboardcode') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('keycodes')}>生成按键码</ActionBtn>
        </div>
      );
    }

    if (id === 'endecodejs') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('js_encode')}>JS 加密 (eval/unescape)</ActionBtn>
          <ActionBtn onClick={run('js_decode')}>JS 解密</ActionBtn>
        </div>
      );
    }
    if (id === 'confundirjs') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('js_obfuscate')}>混淆加密</ActionBtn>
        </div>
      );
    }
    if (id === 'formatxml') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('format_xml')}>格式化 XML</ActionBtn>
          <ActionBtn onClick={run('minify_xml')}>压缩 XML</ActionBtn>
        </div>
      );
    }
    if (id === 'formatjs') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('format_code')}>格式化 JavaScript</ActionBtn>
          <ActionBtn onClick={run('minify_js')}>压缩代码</ActionBtn>
        </div>
      );
    }
    if (id === 'html2js' || id === 'htmloutjs') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('html_to_js')}>HTML 转 JS</ActionBtn>
          <ActionBtn onClick={run('js_to_html')}>JS 转 HTML</ActionBtn>
        </div>
      );
    }
    if (id === 'htmlescape') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('html_escape')}>HTML 转义</ActionBtn>
          <ActionBtn onClick={run('html_unescape')}>HTML 反转义</ActionBtn>
        </div>
      );
    }
    if (id === 'html2cj') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('html_to_cs')}>转 C#</ActionBtn>
          <ActionBtn onClick={run('html_to_jsp')}>转 JSP</ActionBtn>
        </div>
      );
    }
    if (id === 'html2php') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('html_to_php')}>转 PHP</ActionBtn>
        </div>
      );
    }
    if (id === 'html2all') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('html_to_asp')}>转 ASP</ActionBtn>
          <ActionBtn onClick={run('html_to_perl')}>转 Perl</ActionBtn>
        </div>
      );
    }
    if (id === 'html2ubb') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('html_to_ubb')}>HTML 转 UBB</ActionBtn>
          <ActionBtn onClick={run('ubb_to_html')}>UBB 转 HTML</ActionBtn>
        </div>
      );
    }
    if (id === 'htmlmarkdown') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('html_to_md')}>HTML 转 Markdown</ActionBtn>
          <ActionBtn onClick={run('md_to_html')}>Markdown 转 HTML</ActionBtn>
        </div>
      );
    }
    if (id === 'formatfilter') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('strip_tags')}>过滤 HTML 标签</ActionBtn>
        </div>
      );
    }
    if (id === 'htaccess2nginx') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn primary onClick={run('htaccess_to_nginx')}>转 Nginx 规则</ActionBtn>
        </div>
      );
    }
    if (id.startsWith('format') || id.startsWith('html')) {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <ActionBtn
            primary
            onClick={() => {
              if (id.includes('sql')) void handleExecute('format_sql');
              else if (id.includes('html')) void handleExecute('format_html');
              else if (id.includes('css')) void handleExecute('format_css');
              else void handleExecute('format_code');
            }}
          >
            格式化排版
          </ActionBtn>
          <ActionBtn
            onClick={() => {
              if (id.includes('sql')) void handleExecute('minify_sql');
              else if (id.includes('html')) void handleExecute('minify_html');
              else if (id.includes('css')) void handleExecute('minify_css');
              else void handleExecute('minify_js');
            }}
          >
            压缩代码
          </ActionBtn>
        </div>
      );
    }

    if (id === 'txtreplace') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={findText}
            onChange={(e) => setFindText(e.target.value)}
            placeholder="查找"
            className="px-2.5 py-1 rounded-md bg-muted border border-border text-foreground text-xs w-28"
          />
          <input
            type="text"
            value={replaceText}
            onChange={(e) => setReplaceText(e.target.value)}
            placeholder="替换为"
            className="px-2.5 py-1 rounded-md bg-muted border border-border text-foreground text-xs w-28"
          />
          <ActionBtn primary onClick={run('replace_all')}>全部替换</ActionBtn>
        </div>
      );
    }

    return (
      <div className="flex flex-wrap items-center gap-2">
        {id === 'pinyin' && (
          <>
            <ActionBtn primary onClick={run('pinyin')}>带声调拼音</ActionBtn>
            <ActionBtn onClick={run('pinyin_none')}>无声调拼音</ActionBtn>
          </>
        )}
        {id === 'jianfan' && (
          <>
            <ActionBtn primary onClick={run('s2t')}>简体转繁体</ActionBtn>
            <ActionBtn onClick={run('t2s')}>繁体转简体</ActionBtn>
          </>
        )}
        {id === 'camelcase' && (
          <>
            <ActionBtn primary onClick={run('case_camel')}>转 camelCase</ActionBtn>
            <ActionBtn onClick={run('case_snake')}>转 snake_case</ActionBtn>
            <ActionBtn onClick={run('case_kebab')}>转 kebab-case</ActionBtn>
          </>
        )}
        {id === 'enlower' && (
          <>
            <ActionBtn primary onClick={run('case_lower')}>转小写</ActionBtn>
            <ActionBtn onClick={run('case_upper')}>转大写</ActionBtn>
            <ActionBtn onClick={run('case_title')}>首字母大写</ActionBtn>
          </>
        )}
        {id === 'quchong' && <ActionBtn primary onClick={run('dedup')}>去除重复行并排序</ActionBtn>}
        {id === 'txtcount' && <ActionBtn primary onClick={run('count_text')}>统计字数与字符</ActionBtn>}
        {id === 'autoformat' && <ActionBtn primary onClick={run('autoformat_article')}>一键自动段落排版</ActionBtn>}
        {id === 'rmbdaxie' && <ActionBtn primary onClick={run('rmb_capital')}>转换为大写金额</ActionBtn>}
        {id === 'unixtime' && <ActionBtn primary onClick={run('unixtime')}>转换时间戳</ActionBtn>}
        {id === 'uuid' && <ActionBtn primary onClick={run('gen_uuid')}>生成 10 个 UUID</ActionBtn>}
        {id === 'guid' && <ActionBtn primary onClick={run('gen_guid')}>生成 10 个 GUID</ActionBtn>}
        {id === 'password' && <ActionBtn primary onClick={run('gen_password')}>生成 10 个强密码</ActionBtn>}
        {id === 'morse' && (
          <>
            <ActionBtn primary onClick={run('morse_encode')}>转摩尔斯电码</ActionBtn>
            <ActionBtn onClick={run('morse_decode')}>解码摩尔斯</ActionBtn>
          </>
        )}
        {id === 'shupai' && <ActionBtn primary onClick={run('vertical_text')}>竖排排版</ActionBtn>}
        {id === 'textflip' && (
          <>
            <ActionBtn primary onClick={run('flip_full')}>整体倒序</ActionBtn>
            <ActionBtn onClick={run('flip_lines')}>按行倒序</ActionBtn>
          </>
        )}
        {id === 'zipstringtext' && (
          <>
            <ActionBtn primary onClick={run('zip_spaces')}>压缩空白</ActionBtn>
            <ActionBtn onClick={run('zip_all')}>去除全部空白</ActionBtn>
            <ActionBtn onClick={run('zip_blank')}>去除空行</ActionBtn>
          </>
        )}
        {id === 'quanbaojiao' && (
          <>
            <ActionBtn primary onClick={run('full_to_half')}>全角转半角</ActionBtn>
            <ActionBtn onClick={run('half_to_full')}>半角转全角</ActionBtn>
          </>
        )}
        {id === 'hexconvert' && <ActionBtn primary onClick={run('hex_convert')}>进制转换</ActionBtn>}
        {id === 'hexrgb' && <ActionBtn primary onClick={run('rgb_convert')}>颜色转换</ActionBtn>}
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-card border border-border shadow-sm">
        {renderActionButtons()}

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => void loadSampleData()}
            className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted border border-border/40 transition-colors"
          >
            示例数据
          </button>
          <button
            type="button"
            onClick={() => {
              setInput('');
              setOutput('');
              setError(null);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-rose-500 hover:bg-rose-500/10 border border-border/40 transition-colors flex items-center gap-1"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>清空</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-[420px]">
        <div className="flex flex-col rounded-2xl bg-card border border-border shadow-sm overflow-hidden focus-within:border-primary/50 transition-colors">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/60 bg-muted/20 text-xs">
            <span className="font-semibold text-foreground">输入区域 (Input)</span>
            <span className="text-muted-foreground font-mono">{input.length} 字符</span>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="在此粘贴或输入内容..."
            className="flex-1 w-full p-4 bg-transparent text-sm font-mono text-foreground placeholder:text-muted-foreground/60 resize-none focus:outline-none min-h-[360px]"
          />
        </div>

        <div className="flex flex-col rounded-2xl bg-card border border-border shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/60 bg-muted/20 text-xs">
            <span className="font-semibold text-foreground">输出结果 (Output)</span>
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground font-mono">{output.length} 字符</span>
              <CopyButton text={output} />
            </div>
          </div>
          <textarea
            readOnly
            value={output}
            placeholder="运算或转换结果将显示在这里..."
            className="flex-1 w-full p-4 bg-muted/10 text-sm font-mono text-foreground placeholder:text-muted-foreground/60 resize-none focus:outline-none min-h-[360px]"
          />
        </div>
      </div>
    </div>
  );
}
