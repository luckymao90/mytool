'use client';

import React, { useState, useEffect } from 'react';
import { CopyButton } from '../shared/CopyButton';
import { Sparkles, Trash2, ArrowRightLeft, FileCode2, Check, AlertCircle, RefreshCw } from 'lucide-react';
import { ToolMetadata } from '@/config/tools.config';

// Import our engines
import * as JsonEngine from '@/lib/engines/json-engine';
import * as CryptoEngine from '@/lib/engines/crypto-engine';
import * as FormatEngine from '@/lib/engines/format-engine';
import * as TextEngine from '@/lib/engines/text-engine';

interface GenericToolWorkspaceProps {
  tool: ToolMetadata;
}

export function GenericToolWorkspace({ tool }: GenericToolWorkspaceProps) {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [secretKey, setSecretKey] = useState('1234567890123456');
  const [activeTab, setActiveTab] = useState<string>('default');
  const [error, setError] = useState<string | null>(null);
  const [countStats, setCountStats] = useState<any>(null);

  // Initialize with sample data based on tool.id
  useEffect(() => {
    loadSampleData();
  }, [tool.id]);

  const loadSampleData = () => {
    setError(null);
    switch (tool.id) {
      case 'json':
      case 'jsonzip':
      case 'jsonudview':
      case 'jsonlrview':
        const sampleJson = '{"name":"DevTools","version":"1.0.0","features":["JSON","Crypto","Format","Text"],"author":{"name":"Coffee","github":"luckymao90"}}';
        setInput(sampleJson);
        setOutput(JsonEngine.formatJSON(sampleJson).result);
        break;
      case 'json2go':
        const jsonForGo = '{"id":1001,"title":"Hello World","published":true,"tags":["go","dev"],"user":{"name":"Alice","email":"alice@example.com"}}';
        setInput(jsonForGo);
        setOutput(JsonEngine.jsonToGo(jsonForGo).result);
        break;
      case 'json2java':
        const jsonForJava = '{"orderId":"ORD998","totalAmount":199.5,"isPaid":true,"items":[{"name":"Coffee Cup","price":25.0}]}';
        setInput(jsonForJava);
        setOutput(JsonEngine.jsonToJava(jsonForJava).result);
        break;
      case 'json2cs':
        const jsonForCs = '{"userId":101,"username":"developer","isActive":true,"roles":["admin","editor"]}';
        setInput(jsonForCs);
        setOutput(JsonEngine.jsonToCSharp(jsonForCs).result);
        break;
      case 'sql2java':
        const sampleSql = 'CREATE TABLE `user_info` (\n  `id` bigint(20) NOT NULL,\n  `username` varchar(50) NOT NULL,\n  `email` varchar(100) DEFAULT NULL,\n  `created_at` datetime NOT NULL,\n  `is_active` tinyint(1) DEFAULT 1\n);';
        setInput(sampleSql);
        setOutput(JsonEngine.sqlToJava(sampleSql).result);
        break;
      case 'json2yaml':
        const jsonForYaml = '{"app":"nextjs","port":3000,"database":{"host":"localhost","port":5432}}';
        setInput(jsonForYaml);
        setOutput(JsonEngine.jsonToYaml(jsonForYaml).result);
        break;
      case 'excel2json':
        const csvSample = 'name,age,city\nAlice,25,Beijing\nBob,30,Shanghai\nCharlie,28,Shenzhen';
        setInput(csvSample);
        handleCsvToJson(csvSample);
        break;
      case 'md5':
        const md5Sample = 'Hello World 2026';
        setInput(md5Sample);
        const md5Res = CryptoEngine.md5Encrypt(md5Sample);
        setOutput(`32位小写: ${md5Res.md5_32_lower}\n32位大写: ${md5Res.md5_32_upper}\n16位小写: ${md5Res.md5_16_lower}\n16位大写: ${md5Res.md5_16_upper}`);
        break;
      case 'allencrypt':
      case 'shaencrypt':
        const hashSample = 'DevTools 2026';
        setInput(hashSample);
        const hashes = CryptoEngine.allHash(hashSample);
        setOutput(Object.entries(hashes).map(([k, v]) => `${k.toUpperCase().padEnd(10)} : ${v}`).join('\n'));
        break;
      case 'base64':
        const b64Sample = '欢迎使用 DevTools 开发者全能工具箱！';
        setInput(b64Sample);
        setOutput(CryptoEngine.base64Encode(b64Sample));
        break;
      case 'aesencrypt':
      case 'deencrypt':
        const aesSample = 'Secret sensitive data payload 2026';
        setInput(aesSample);
        setOutput(CryptoEngine.aesEncrypt(aesSample, secretKey));
        break;
      case 'uuid':
      case 'guid':
        const uuids = CryptoEngine.generateUUID(5, false, true);
        setOutput(uuids.join('\n'));
        break;
      case 'password':
        const pwds = CryptoEngine.generatePassword({ length: 16, useUpper: true, useLower: true, useNumbers: true, useSymbols: true, count: 5 });
        setOutput(pwds.join('\n'));
        break;
      case 'morse':
        const morseSample = 'SOS HELLO WORLD';
        setInput(morseSample);
        setOutput(CryptoEngine.morseEncode(morseSample));
        break;
      case 'barcode':
        setInput('https://github.com/luckymao90/mytool');
        break;
      case 'unixtime':
        const now = Date.now();
        setInput(String(Math.floor(now / 1000)));
        const timeRes = TextEngine.formatTimestamp(now, true);
        setOutput(`北京时间: ${timeRes.beijing}\nUTC 时间: ${timeRes.utc}\nISO 标准: ${timeRes.iso}\n秒级时间戳: ${timeRes.seconds}\n毫秒时间戳: ${timeRes.milliseconds}`);
        break;
      case 'formatsql':
      case 'formatcsql':
        const sqlCode = 'select u.id, u.name, o.order_no from users u left join orders o on u.id = o.user_id where u.status = 1 and o.amount > 100 order by o.created_at desc;';
        setInput(sqlCode);
        setOutput(FormatEngine.formatSQL(sqlCode));
        break;
      case 'formathtml':
        const htmlCode = '<div class="container"><h1 class="title">DevTools</h1><p>Modern developer tools</p></div>';
        setInput(htmlCode);
        setOutput(FormatEngine.formatHTML(htmlCode));
        break;
      case 'formatcss':
        const cssCode = '.btn{display:inline-block;padding:8px 16px;background:#3b82f6;color:#fff;border-radius:8px;}';
        setInput(cssCode);
        setOutput(FormatEngine.formatCSS(cssCode));
        break;
      case 'pinyin':
        const pinyinText = '咖啡的编程工具小站，简单高效。';
        setInput(pinyinText);
        setOutput(TextEngine.convertPinyin(pinyinText, 'tone'));
        break;
      case 'jianfan':
        const jianfanText = '憂鬱的臺灣烏龜在繁體中文與簡體中文之間轉換。';
        setInput(jianfanText);
        setOutput(TextEngine.convertChinese(jianfanText, false));
        break;
      case 'autoformat':
        const articleText = '这是第一段文字，没有缩进。\n这是第二段文字内容。\n\n\n这是第三段文字。';
        setInput(articleText);
        setOutput(TextEngine.autoFormatArticle(articleText));
        break;
      case 'camelcase':
        const caseText = 'user_account_balance\norder_item_list\ncreate_time';
        setInput(caseText);
        setOutput(caseText.split('\n').map((l) => TextEngine.convertCase(l, 'camel')).join('\n'));
        break;
      case 'rmbdaxie':
        setInput('1234567.89');
        setOutput(TextEngine.rmbToCapital('1234567.89'));
        break;
      case 'txtcount':
        const countTextSample = 'DevTools 是一款极简现代的开发者工具箱，拥有 160+ 款好用的在线工具。';
        setInput(countTextSample);
        const stats = TextEngine.countText(countTextSample);
        setCountStats(stats);
        setOutput(`总字符数: ${stats.totalChars}\n中文字数: ${stats.chineseChars}\n英文单词: ${stats.englishWords}\n数字个数: ${stats.numbers}\n总行数: ${stats.lines}\n字节大小: ${stats.bytes} 字节\n预估阅读时间: 约 ${stats.readingTimeMinutes} 分钟`);
        break;
      case 'hexconvert':
        setInput('255');
        setOutput(`2 进制: ${TextEngine.convertBase('255', 10, 2)}\n8 进制: ${TextEngine.convertBase('255', 10, 8)}\n10 进制: 255\n16 进制: ${TextEngine.convertBase('255', 10, 16).toUpperCase()}\n32 进制: ${TextEngine.convertBase('255', 10, 32)}\n62 进制: ${TextEngine.convertBase('255', 10, 62)}`);
        break;
      case 'hexrgb':
        setInput('#6366f1');
        const rgb = TextEngine.hexToRgb('#6366f1');
        setOutput(`HEX: #6366F1\nRGB: rgb(${rgb?.r}, ${rgb?.g}, ${rgb?.b})\nRGBA: rgba(${rgb?.r}, ${rgb?.g}, ${rgb?.b}, 1.0)`);
        break;
      default:
        setInput('Hello DevTools 2026');
        setOutput('Hello DevTools 2026');
    }
  };

  const handleCsvToJson = (csv: string) => {
    try {
      const lines = csv.trim().split('\n');
      if (lines.length === 0) return;
      const headers = lines[0].split(',').map((h) => h.trim());
      const rows = lines.slice(1).map((line) => {
        const values = line.split(',').map((v) => v.trim());
        const obj: Record<string, string> = {};
        headers.forEach((h, i) => {
          obj[h] = values[i] || '';
        });
        return obj;
      });
      setOutput(JSON.stringify(rows, null, 2));
    } catch {
      setError('CSV 解析失败');
    }
  };

  // Main Action Executor
  const handleExecute = (actionType: string) => {
    setError(null);
    try {
      switch (actionType) {
        // JSON Actions
        case 'json_format':
          const fmt = JsonEngine.formatJSON(input);
          if (!fmt.success) setError(fmt.error || '格式化失败');
          else setOutput(fmt.result);
          break;
        case 'json_minify':
          const min = JsonEngine.minifyJSON(input);
          if (!min.success) setError(min.error || '压缩失败');
          else setOutput(min.result);
          break;
        case 'json_escape':
          setOutput(JsonEngine.escapeJSON(input));
          break;
        case 'json_unescape':
          setOutput(JsonEngine.unescapeJSON(input));
          break;
        case 'json_to_go':
          const goRes = JsonEngine.jsonToGo(input);
          if (!goRes.success) setError(goRes.error || '转换失败');
          else setOutput(goRes.result);
          break;
        case 'json_to_java':
          const javaRes = JsonEngine.jsonToJava(input);
          if (!javaRes.success) setError(javaRes.error || '转换失败');
          else setOutput(javaRes.result);
          break;
        case 'json_to_cs':
          const csRes = JsonEngine.jsonToCSharp(input);
          if (!csRes.success) setError(csRes.error || '转换失败');
          else setOutput(csRes.result);
          break;
        case 'json_to_yaml':
          const yamlRes = JsonEngine.jsonToYaml(input);
          if (!yamlRes.success) setError(yamlRes.error || '转换失败');
          else setOutput(yamlRes.result);
          break;
        case 'yaml_to_json':
          const jsonFromYaml = JsonEngine.yamlToJson(input);
          if (!jsonFromYaml.success) setError(jsonFromYaml.error || '转换失败');
          else setOutput(jsonFromYaml.result);
          break;
        case 'sql_to_java':
          const sqlRes = JsonEngine.sqlToJava(input);
          if (!sqlRes.success) setError(sqlRes.error || '转换失败');
          else setOutput(sqlRes.result);
          break;

        // Crypto Actions
        case 'md5':
          const md5Res = CryptoEngine.md5Encrypt(input);
          setOutput(`32位小写: ${md5Res.md5_32_lower}\n32位大写: ${md5Res.md5_32_upper}\n16位小写: ${md5Res.md5_16_lower}\n16位大写: ${md5Res.md5_16_upper}`);
          break;
        case 'all_hash':
          const allH = CryptoEngine.allHash(input);
          setOutput(Object.entries(allH).map(([k, v]) => `${k.toUpperCase().padEnd(10)} : ${v}`).join('\n'));
          break;
        case 'base64_encode':
          setOutput(CryptoEngine.base64Encode(input));
          break;
        case 'base64_decode':
          const b64Dec = CryptoEngine.base64Decode(input);
          if (!b64Dec.success) setError(b64Dec.error || '解码失败');
          else setOutput(b64Dec.result);
          break;
        case 'aes_encrypt':
          setOutput(CryptoEngine.aesEncrypt(input, secretKey));
          break;
        case 'aes_decrypt':
          const aesDec = CryptoEngine.aesDecrypt(input, secretKey);
          if (!aesDec.success) setError(aesDec.error || '解密失败');
          else setOutput(aesDec.result);
          break;
        case 'des_encrypt':
          setOutput(CryptoEngine.desEncrypt(input, secretKey));
          break;
        case 'des_decrypt':
          const desDec = CryptoEngine.desDecrypt(input, secretKey);
          if (!desDec.success) setError(desDec.error || '解密失败');
          else setOutput(desDec.result);
          break;
        case 'gen_uuid':
          setOutput(CryptoEngine.generateUUID(10, false, true).join('\n'));
          break;
        case 'gen_password':
          setOutput(CryptoEngine.generatePassword({ length: 16, useUpper: true, useLower: true, useNumbers: true, useSymbols: true, count: 10 }).join('\n'));
          break;
        case 'morse_encode':
          setOutput(CryptoEngine.morseEncode(input));
          break;
        case 'morse_decode':
          setOutput(CryptoEngine.morseDecode(input));
          break;

        // Formatting Actions
        case 'format_sql':
          setOutput(FormatEngine.formatSQL(input));
          break;
        case 'minify_sql':
          setOutput(FormatEngine.minifySQL(input));
          break;
        case 'format_html':
          setOutput(FormatEngine.formatHTML(input));
          break;
        case 'minify_html':
          setOutput(FormatEngine.minifyHTML(input));
          break;
        case 'format_css':
          setOutput(FormatEngine.formatCSS(input));
          break;
        case 'minify_css':
          setOutput(FormatEngine.minifyCSS(input));
          break;
        case 'format_code':
          setOutput(FormatEngine.formatCode(input, 'javascript'));
          break;
        case 'html_escape':
          setOutput(FormatEngine.htmlEscape(input));
          break;
        case 'html_unescape':
          setOutput(FormatEngine.htmlUnescape(input));
          break;
        case 'html_to_js':
          setOutput(FormatEngine.htmlToJs(input));
          break;
        case 'js_to_html':
          setOutput(FormatEngine.jsToHtml(input));
          break;
        case 'html_to_md':
          setOutput(FormatEngine.htmlToMarkdown(input));
          break;
        case 'md_to_html':
          setOutput(FormatEngine.markdownToHtml(input));
          break;
        case 'htaccess_to_nginx':
          setOutput(FormatEngine.htaccessToNginx(input));
          break;

        // Text Processing Actions
        case 'pinyin':
          setOutput(TextEngine.convertPinyin(input, 'tone'));
          break;
        case 'pinyin_none':
          setOutput(TextEngine.convertPinyin(input, 'none'));
          break;
        case 's2t':
          setOutput(TextEngine.convertChinese(input, true));
          break;
        case 't2s':
          setOutput(TextEngine.convertChinese(input, false));
          break;
        case 'autoformat_article':
          setOutput(TextEngine.autoFormatArticle(input));
          break;
        case 'count_text':
          const stats = TextEngine.countText(input);
          setCountStats(stats);
          setOutput(`总字符数: ${stats.totalChars}\n中文字数: ${stats.chineseChars}\n英文单词: ${stats.englishWords}\n数字个数: ${stats.numbers}\n总行数: ${stats.lines}\n字节大小: ${stats.bytes} 字节\n预估阅读时间: 约 ${stats.readingTimeMinutes} 分钟`);
          break;
        case 'case_camel':
          setOutput(input.split('\n').map((l) => TextEngine.convertCase(l, 'camel')).join('\n'));
          break;
        case 'case_snake':
          setOutput(input.split('\n').map((l) => TextEngine.convertCase(l, 'snake')).join('\n'));
          break;
        case 'case_kebab':
          setOutput(input.split('\n').map((l) => TextEngine.convertCase(l, 'kebab')).join('\n'));
          break;
        case 'case_upper':
          setOutput(input.toUpperCase());
          break;
        case 'case_lower':
          setOutput(input.toLowerCase());
          break;
        case 'rmb_capital':
          setOutput(TextEngine.rmbToCapital(input));
          break;
        case 'dedup':
          setOutput(TextEngine.deduplicateLines(input, 'asc'));
          break;
        case 'flip_full':
          setOutput(TextEngine.flipText(input, 'full'));
          break;
        case 'flip_lines':
          setOutput(TextEngine.flipText(input, 'lines'));
          break;
        case 'vertical_text':
          setOutput(TextEngine.verticalText(input, 12));
          break;
        case 'full_to_half':
          setOutput(TextEngine.fullToHalf(input));
          break;
        case 'half_to_full':
          setOutput(TextEngine.halfToFull(input));
          break;
        case 'unixtime':
          const timeRes = TextEngine.formatTimestamp(input, false);
          setOutput(`北京时间: ${timeRes.beijing}\nUTC 时间: ${timeRes.utc}\nISO 标准: ${timeRes.iso}\n秒级时间戳: ${timeRes.seconds}\n毫秒时间戳: ${timeRes.milliseconds}`);
          break;
        case 'hex_convert':
          setOutput(`2 进制: ${TextEngine.convertBase(input, 10, 2)}\n8 进制: ${TextEngine.convertBase(input, 10, 8)}\n10 进制: ${input}\n16 进制: ${TextEngine.convertBase(input, 10, 16).toUpperCase()}\n32 进制: ${TextEngine.convertBase(input, 10, 32)}\n62 进制: ${TextEngine.convertBase(input, 10, 62)}`);
          break;
        case 'rgb_convert':
          const rgbObj = TextEngine.hexToRgb(input);
          if (rgbObj) {
            setOutput(`HEX: ${input.toUpperCase()}\nRGB: rgb(${rgbObj.r}, ${rgbObj.g}, ${rgbObj.b})\nRGBA: rgba(${rgbObj.r}, ${rgbObj.g}, ${rgbObj.b}, 1.0)`);
          } else {
            setError('无效的 HEX 颜色值格式 (例如: #3B82F6)');
          }
          break;
        default:
          setOutput(input);
      }
    } catch (err: any) {
      setError(err.message || '处理过程中发生错误');
    }
  };

  // Render Category Toolbar Actions
  const renderActionButtons = () => {
    const id = tool.id;

    if (id.startsWith('json')) {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => handleExecute('json_format')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>JSON 格式化</span>
          </button>
          <button
            onClick={() => handleExecute('json_minify')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-card border border-border hover:bg-muted text-foreground transition-colors"
          >
            压缩单行
          </button>
          <button
            onClick={() => handleExecute('json_escape')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-card border border-border hover:bg-muted text-foreground transition-colors"
          >
            转义双引号
          </button>
          <button
            onClick={() => handleExecute('json_unescape')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-card border border-border hover:bg-muted text-foreground transition-colors"
          >
            去除转义
          </button>
          <button
            onClick={() => handleExecute('json_to_go')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-card border border-border hover:bg-muted text-foreground transition-colors"
          >
            转 Go 结构体
          </button>
          <button
            onClick={() => handleExecute('json_to_java')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-card border border-border hover:bg-muted text-foreground transition-colors"
          >
            转 Java 实体类
          </button>
          <button
            onClick={() => handleExecute('json_to_cs')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-card border border-border hover:bg-muted text-foreground transition-colors"
          >
            转 C# Model
          </button>
          <button
            onClick={() => handleExecute('json_to_yaml')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-card border border-border hover:bg-muted text-foreground transition-colors"
          >
            转 YAML
          </button>
        </div>
      );
    }

    if (id === 'md5' || id === 'allencrypt' || id === 'shaencrypt') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => handleExecute('md5')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm"
          >
            MD5 加密 (16/32位)
          </button>
          <button
            onClick={() => handleExecute('all_hash')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-card border border-border hover:bg-muted text-foreground transition-colors"
          >
            计算全算法散列
          </button>
        </div>
      );
    }

    if (id === 'base64') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => handleExecute('base64_encode')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm"
          >
            Base64 编码
          </button>
          <button
            onClick={() => handleExecute('base64_decode')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-card border border-border hover:bg-muted text-foreground transition-colors"
          >
            Base64 解码
          </button>
        </div>
      );
    }

    if (id.includes('aes') || id.includes('des') || id === 'deencrypt') {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mr-2">
            <span>密钥:</span>
            <input
              type="text"
              value={secretKey}
              onChange={(e) => setSecretKey(e.target.value)}
              className="px-2.5 py-1 rounded-md bg-muted border border-border text-foreground font-mono text-xs w-44"
              placeholder="输入加密密钥"
            />
          </div>
          <button
            onClick={() => handleExecute('aes_encrypt')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm"
          >
            AES 加密
          </button>
          <button
            onClick={() => handleExecute('aes_decrypt')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-card border border-border hover:bg-muted text-foreground transition-colors"
          >
            AES 解密
          </button>
          <button
            onClick={() => handleExecute('des_encrypt')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-card border border-border hover:bg-muted text-foreground transition-colors"
          >
            DES 加密
          </button>
        </div>
      );
    }

    if (id.startsWith('format') || id.startsWith('html')) {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              if (id.includes('sql')) handleExecute('format_sql');
              else if (id.includes('html')) handleExecute('format_html');
              else if (id.includes('css')) handleExecute('format_css');
              else handleExecute('format_code');
            }}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm"
          >
            格式化排版
          </button>
          <button
            onClick={() => {
              if (id.includes('sql')) handleExecute('minify_sql');
              else if (id.includes('html')) handleExecute('minify_html');
              else if (id.includes('css')) handleExecute('minify_css');
            }}
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-card border border-border hover:bg-muted text-foreground transition-colors"
          >
            压缩代码
          </button>
          <button
            onClick={() => handleExecute('html_escape')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-card border border-border hover:bg-muted text-foreground transition-colors"
          >
            HTML 实体转义
          </button>
          <button
            onClick={() => handleExecute('html_to_js')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-card border border-border hover:bg-muted text-foreground transition-colors"
          >
            转 JS 字符串
          </button>
          <button
            onClick={() => handleExecute('html_to_md')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-card border border-border hover:bg-muted text-foreground transition-colors"
          >
            转 Markdown
          </button>
        </div>
      );
    }

    // Default text action toolbar
    return (
      <div className="flex flex-wrap items-center gap-2">
        {id === 'pinyin' && (
          <>
            <button
              onClick={() => handleExecute('pinyin')}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
            >
              带声调拼音
            </button>
            <button
              onClick={() => handleExecute('pinyin_none')}
              className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-card border border-border hover:bg-muted text-foreground"
            >
              无声调拼音
            </button>
          </>
        )}
        {id === 'jianfan' && (
          <>
            <button
              onClick={() => handleExecute('s2t')}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
            >
              简体转繁体
            </button>
            <button
              onClick={() => handleExecute('t2s')}
              className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-card border border-border hover:bg-muted text-foreground"
            >
              繁体转简体
            </button>
          </>
        )}
        {id === 'camelcase' && (
          <>
            <button
              onClick={() => handleExecute('case_camel')}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
            >
              转 camelCase
            </button>
            <button
              onClick={() => handleExecute('case_snake')}
              className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-card border border-border hover:bg-muted text-foreground"
            >
              转 snake_case
            </button>
            <button
              onClick={() => handleExecute('case_kebab')}
              className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-card border border-border hover:bg-muted text-foreground"
            >
              转 kebab-case
            </button>
          </>
        )}
        {id === 'quchong' && (
          <button
            onClick={() => handleExecute('dedup')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
          >
            去除重复行并排序
          </button>
        )}
        {id === 'txtcount' && (
          <button
            onClick={() => handleExecute('count_text')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
          >
            统计字数与字符
          </button>
        )}
        {id === 'autoformat' && (
          <button
            onClick={() => handleExecute('autoformat_article')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
          >
            一键自动段落排版
          </button>
        )}
        {id === 'rmbdaxie' && (
          <button
            onClick={() => handleExecute('rmb_capital')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
          >
            转换为大写金额
          </button>
        )}
        {id === 'unixtime' && (
          <button
            onClick={() => handleExecute('unixtime')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
          >
            转换时间戳
          </button>
        )}
        {id === 'uuid' && (
          <button
            onClick={() => handleExecute('gen_uuid')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
          >
            生成 10 个 UUID
          </button>
        )}
        {id === 'password' && (
          <button
            onClick={() => handleExecute('gen_password')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
          >
            生成 10 个强密码
          </button>
        )}
        {id === 'morse' && (
          <>
            <button
              onClick={() => handleExecute('morse_encode')}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
            >
              转摩尔斯电码
            </button>
            <button
              onClick={() => handleExecute('morse_decode')}
              className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-card border border-border hover:bg-muted text-foreground"
            >
              解码摩尔斯
            </button>
          </>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-card border border-border shadow-sm">
        {renderActionButtons()}

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={loadSampleData}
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

      {/* Error alert if any */}
      {error && (
        <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Editor Grid (Split Left & Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-[420px]">
        {/* Input Box */}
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

        {/* Output Box */}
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
