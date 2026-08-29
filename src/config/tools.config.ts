export interface ToolMetadata {
  id: string;
  name: string;
  path: string;
  category: string;
  title: string;
  description: string;
  keywords: string[];
  featured?: boolean;
  /** Hidden tools stay in the catalog for later, but are removed from UI, sitemap, and routes. */
  hidden?: boolean;
}

export const TOOLS_CONFIG: ToolMetadata[] = [
  {
    "id": "json",
    "name": "JSON 格式化解析",
    "path": "/json",
    "category": "json",
    "title": "JSON 格式化解析 - 咖啡的开发者在线工具小站",
    "description": "JSON 格式化解析，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "JSON 格式化解析"
    ],
    "featured": true
  },
  {
    "id": "jsonudview",
    "name": "JSON 格式化 (上下分屏)",
    "path": "/jsonudview",
    "category": "json",
    "title": "JSON 格式化 (上下分屏) - 咖啡的开发者在线工具小站",
    "description": "JSON 格式化 (上下分屏)，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "JSON 格式化 (上下分屏)"
    ],
    "featured": false
  },
  {
    "id": "jsonlrview",
    "name": "JSON 格式化 (左右分屏)",
    "path": "/jsonlrview",
    "category": "json",
    "title": "JSON 格式化 (左右分屏) - 咖啡的开发者在线工具小站",
    "description": "JSON 格式化 (左右分屏)，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "JSON 格式化 (左右分屏)"
    ],
    "featured": false
  },
  {
    "id": "jsonzip",
    "name": "JSON 在线压缩与转义",
    "path": "/jsonzip",
    "category": "json",
    "title": "JSON 在线压缩与转义 - 咖啡的开发者在线工具小站",
    "description": "JSON 在线压缩与转义，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "JSON 在线压缩与转义"
    ],
    "featured": false
  },
  {
    "id": "json2cs",
    "name": "JSON 转 C# 实体类",
    "path": "/json2cs",
    "category": "json",
    "title": "JSON 转 C# 实体类 - 咖啡的开发者在线工具小站",
    "description": "JSON 转 C# 实体类，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "JSON 转 C# 实体类"
    ],
    "featured": false
  },
  {
    "id": "json2java",
    "name": "JSON 转 Java 实体类",
    "path": "/json2java",
    "category": "json",
    "title": "JSON 转 Java 实体类 - 咖啡的开发者在线工具小站",
    "description": "JSON 转 Java 实体类，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "JSON 转 Java 实体类"
    ],
    "featured": false
  },
  {
    "id": "json2go",
    "name": "JSON 转 Go 结构体",
    "path": "/json2go",
    "category": "json",
    "title": "JSON 转 Go 结构体 - 咖啡的开发者在线工具小站",
    "description": "JSON 转 Go 结构体，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "JSON 转 Go 结构体"
    ],
    "featured": true
  },
  {
    "id": "sql2java",
    "name": "SQL 转 Java 实体类",
    "path": "/sql2java",
    "category": "json",
    "title": "SQL 转 Java 实体类 - 咖啡的开发者在线工具小站",
    "description": "SQL 转 Java 实体类，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "SQL 转 Java 实体类"
    ],
    "featured": false
  },
  {
    "id": "json2xml",
    "name": "XML 与 JSON 互转",
    "path": "/json2xml",
    "category": "json",
    "title": "XML 与 JSON 互转 - 咖啡的开发者在线工具小站",
    "description": "XML 与 JSON 互转，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "XML 与 JSON 互转"
    ],
    "featured": false
  },
  {
    "id": "excel2json",
    "name": "Excel / CSV 转 JSON",
    "path": "/excel2json",
    "category": "json",
    "title": "Excel / CSV 转 JSON - 咖啡的开发者在线工具小站",
    "description": "Excel / CSV 转 JSON，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "Excel / CSV 转 JSON"
    ],
    "featured": false
  },
  {
    "id": "json2excel",
    "name": "JSON 转 Excel / CSV",
    "path": "/json2excel",
    "category": "json",
    "title": "JSON 转 Excel / CSV - 咖啡的开发者在线工具小站",
    "description": "JSON 转 Excel / CSV，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "JSON 转 Excel / CSV"
    ],
    "featured": false
  },
  {
    "id": "json2get",
    "name": "JSON 与 GET 参数互转",
    "path": "/json2get",
    "category": "json",
    "title": "JSON 与 GET 参数互转 - 咖啡的开发者在线工具小站",
    "description": "JSON 与 GET 参数互转，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "JSON 与 GET 参数互转"
    ],
    "featured": false
  },
  {
    "id": "json2yaml",
    "name": "JSON 与 YAML 互转",
    "path": "/json2yaml",
    "category": "json",
    "title": "JSON 与 YAML 互转 - 咖啡的开发者在线工具小站",
    "description": "JSON 与 YAML 互转，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "JSON 与 YAML 互转"
    ],
    "featured": false
  },
  {
    "id": "formathtml",
    "name": "HTML 格式化与压缩",
    "path": "/formathtml",
    "category": "format",
    "title": "HTML 格式化与压缩 - 咖啡的开发者在线工具小站",
    "description": "HTML 格式化与压缩，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "HTML 格式化与压缩"
    ],
    "featured": false
  },
  {
    "id": "formatcss",
    "name": "CSS 格式化与压缩",
    "path": "/formatcss",
    "category": "format",
    "title": "CSS 格式化与压缩 - 咖啡的开发者在线工具小站",
    "description": "CSS 格式化与压缩，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "CSS 格式化与压缩"
    ],
    "featured": false
  },
  {
    "id": "formatjs",
    "name": "JavaScript 格式化与压缩",
    "path": "/formatjs",
    "category": "format",
    "title": "JavaScript 格式化与压缩 - 咖啡的开发者在线工具小站",
    "description": "JavaScript 格式化与压缩，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "JavaScript 格式化与压缩"
    ],
    "featured": false
  },
  {
    "id": "endecodejs",
    "name": "JS 加密与解密",
    "path": "/endecodejs",
    "category": "format",
    "title": "JS 加密与解密 - 咖啡的开发者在线工具小站",
    "description": "JS 加密与解密，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "JS 加密与解密"
    ],
    "featured": false
  },
  {
    "id": "confundirjs",
    "name": "JS 代码混合混淆加密",
    "path": "/confundirjs",
    "category": "format",
    "title": "JS 代码混合混淆加密 - 咖啡的开发者在线工具小站",
    "description": "JS 代码混合混淆加密，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "JS 代码混合混淆加密"
    ],
    "featured": false
  },
  {
    "id": "formatsql",
    "name": "SQL 压缩与格式化",
    "path": "/formatsql",
    "category": "format",
    "title": "SQL 压缩与格式化 - 咖啡的开发者在线工具小站",
    "description": "SQL 压缩与格式化，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "SQL 压缩与格式化"
    ],
    "featured": false
  },
  {
    "id": "formatphp",
    "name": "PHP 代码格式化",
    "path": "/formatphp",
    "category": "format",
    "title": "PHP 代码格式化 - 咖啡的开发者在线工具小站",
    "description": "PHP 代码格式化，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "PHP 代码格式化"
    ],
    "featured": false
  },
  {
    "id": "formatxml",
    "name": "XML 压缩与格式化",
    "path": "/formatxml",
    "category": "format",
    "title": "XML 压缩与格式化 - 咖啡的开发者在线工具小站",
    "description": "XML 压缩与格式化，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "XML 压缩与格式化"
    ],
    "featured": false
  },
  {
    "id": "formatcs",
    "name": "C# 代码格式化",
    "path": "/formatcs",
    "category": "format",
    "title": "C# 代码格式化 - 咖啡的开发者在线工具小站",
    "description": "C# 代码格式化，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "C# 代码格式化"
    ],
    "featured": false
  },
  {
    "id": "formatjava",
    "name": "Java 代码格式化",
    "path": "/formatjava",
    "category": "format",
    "title": "Java 代码格式化 - 咖啡的开发者在线工具小站",
    "description": "Java 代码格式化，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "Java 代码格式化"
    ],
    "featured": false
  },
  {
    "id": "formatcsql",
    "name": "SQL 高级美化排版",
    "path": "/formatcsql",
    "category": "format",
    "title": "SQL 高级美化排版 - 咖啡的开发者在线工具小站",
    "description": "SQL 高级美化排版，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "SQL 高级美化排版"
    ],
    "featured": false
  },
  {
    "id": "formatpy",
    "name": "Python 代码格式化",
    "path": "/formatpy",
    "category": "format",
    "title": "Python 代码格式化 - 咖啡的开发者在线工具小站",
    "description": "Python 代码格式化，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "Python 代码格式化"
    ],
    "featured": false
  },
  {
    "id": "formatruby",
    "name": "Ruby 代码格式化",
    "path": "/formatruby",
    "category": "format",
    "title": "Ruby 代码格式化 - 咖啡的开发者在线工具小站",
    "description": "Ruby 代码格式化，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "Ruby 代码格式化"
    ],
    "featured": false
  },
  {
    "id": "formatc",
    "name": "C 语言代码格式化",
    "path": "/formatc",
    "category": "format",
    "title": "C 语言代码格式化 - 咖啡的开发者在线工具小站",
    "description": "C 语言代码格式化，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "C 语言代码格式化"
    ],
    "featured": false
  },
  {
    "id": "formatcpp",
    "name": "C++ 代码格式化",
    "path": "/formatcpp",
    "category": "format",
    "title": "C++ 代码格式化 - 咖啡的开发者在线工具小站",
    "description": "C++ 代码格式化，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "C++ 代码格式化"
    ],
    "featured": false
  },
  {
    "id": "formatperl",
    "name": "Perl 代码格式化",
    "path": "/formatperl",
    "category": "format",
    "title": "Perl 代码格式化 - 咖啡的开发者在线工具小站",
    "description": "Perl 代码格式化，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "Perl 代码格式化"
    ],
    "featured": false
  },
  {
    "id": "formatvbs",
    "name": "VBScript 代码格式化",
    "path": "/formatvbs",
    "category": "format",
    "title": "VBScript 代码格式化 - 咖啡的开发者在线工具小站",
    "description": "VBScript 代码格式化，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "VBScript 代码格式化"
    ],
    "featured": false
  },
  {
    "id": "html2js",
    "name": "HTML 转 JS",
    "path": "/html2js",
    "category": "format",
    "title": "HTML 转 JS - 咖啡的开发者在线工具小站",
    "description": "HTML 转 JS，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "HTML 转 JS"
    ],
    "featured": false
  },
  {
    "id": "htmloutjs",
    "name": "HTML / JS 互相转换",
    "path": "/htmloutjs",
    "category": "format",
    "title": "HTML / JS 互相转换 - 咖啡的开发者在线工具小站",
    "description": "HTML / JS 互相转换，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "HTML / JS 互相转换"
    ],
    "featured": false
  },
  {
    "id": "htmlescape",
    "name": "HTML 实体转义工具",
    "path": "/htmlescape",
    "category": "format",
    "title": "HTML 实体转义工具 - 咖啡的开发者在线工具小站",
    "description": "HTML 实体转义工具，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "HTML 实体转义工具"
    ],
    "featured": false
  },
  {
    "id": "html2cj",
    "name": "HTML 转 C# / JSP",
    "path": "/html2cj",
    "category": "format",
    "title": "HTML 转 C# / JSP - 咖啡的开发者在线工具小站",
    "description": "HTML 转 C# / JSP，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "HTML 转 C# / JSP"
    ],
    "featured": false
  },
  {
    "id": "html2php",
    "name": "HTML 转 PHP 代码",
    "path": "/html2php",
    "category": "format",
    "title": "HTML 转 PHP 代码 - 咖啡的开发者在线工具小站",
    "description": "HTML 转 PHP 代码，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "HTML 转 PHP 代码"
    ],
    "featured": false
  },
  {
    "id": "html2all",
    "name": "HTML 转 ASP / Perl",
    "path": "/html2all",
    "category": "format",
    "title": "HTML 转 ASP / Perl - 咖啡的开发者在线工具小站",
    "description": "HTML 转 ASP / Perl，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "HTML 转 ASP / Perl"
    ],
    "featured": false
  },
  {
    "id": "htmlfromcsv",
    "name": "Excel / CSV 转 HTML 表格",
    "path": "/htmlfromcsv",
    "category": "format",
    "title": "Excel / CSV 转 HTML 表格 - 咖啡的开发者在线工具小站",
    "description": "Excel / CSV 转 HTML 表格，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "Excel / CSV 转 HTML 表格"
    ],
    "featured": false
  },
  {
    "id": "htmltable",
    "name": "HTML 表格生成器",
    "path": "/htmltable",
    "category": "format",
    "title": "HTML 表格生成器 - 咖啡的开发者在线工具小站",
    "description": "HTML 表格生成器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "HTML 表格生成器"
    ],
    "featured": false
  },
  {
    "id": "html2ubb",
    "name": "HTML / UBB 互转",
    "path": "/html2ubb",
    "category": "format",
    "title": "HTML / UBB 互转 - 咖啡的开发者在线工具小站",
    "description": "HTML / UBB 互转，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "HTML / UBB 互转"
    ],
    "featured": false
  },
  {
    "id": "htmlmarkdown",
    "name": "HTML / Markdown 互转",
    "path": "/htmlmarkdown",
    "category": "format",
    "title": "HTML / Markdown 互转 - 咖啡的开发者在线工具小站",
    "description": "HTML / Markdown 互转，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "HTML / Markdown 互转"
    ],
    "featured": false
  },
  {
    "id": "regex",
    "name": "正则表达式测试工具",
    "path": "/regex",
    "category": "format",
    "title": "正则表达式测试工具 - 咖啡的开发者在线工具小站",
    "description": "正则表达式测试工具，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "正则表达式测试工具"
    ],
    "featured": true
  },
  {
    "id": "regexcode",
    "name": "正则生成各语言代码",
    "path": "/regexcode",
    "category": "format",
    "title": "正则生成各语言代码 - 咖啡的开发者在线工具小站",
    "description": "正则生成各语言代码，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "正则生成各语言代码"
    ],
    "featured": false
  },
  {
    "id": "formatfilter",
    "name": "HTML 标签过滤工具",
    "path": "/formatfilter",
    "category": "format",
    "title": "HTML 标签过滤工具 - 咖啡的开发者在线工具小站",
    "description": "HTML 标签过滤工具，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "HTML 标签过滤工具"
    ],
    "featured": false
  },
  {
    "id": "regexdso",
    "name": "常用正则表达式大全",
    "path": "/regexdso",
    "category": "format",
    "title": "常用正则表达式大全 - 咖啡的开发者在线工具小站",
    "description": "常用正则表达式大全，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "常用正则表达式大全"
    ],
    "featured": false
  },
  {
    "id": "regexsucha",
    "name": "正则表达式语法速查表",
    "path": "/regexsucha",
    "category": "format",
    "title": "正则表达式语法速查表 - 咖啡的开发者在线工具小站",
    "description": "正则表达式语法速查表，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "正则表达式语法速查表"
    ],
    "featured": false
  },
  {
    "id": "runjs",
    "name": "HTML/CSS/JS 在线运行沙盒",
    "path": "/runjs",
    "category": "format",
    "title": "HTML/CSS/JS 在线运行沙盒 - 咖啡的开发者在线工具小站",
    "description": "HTML/CSS/JS 在线运行沙盒，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "HTML/CSS/JS 在线运行沙盒"
    ],
    "featured": false
  },
  {
    "id": "xpath",
    "name": "XPath 在线解析工具",
    "path": "/xpath",
    "category": "format",
    "title": "XPath 在线解析工具 - 咖啡的开发者在线工具小站",
    "description": "XPath 在线解析工具，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "XPath 在线解析工具"
    ],
    "featured": false
  },
  {
    "id": "md5",
    "name": "MD5 在线加密",
    "path": "/md5",
    "category": "crypto",
    "title": "MD5 在线加密 - 咖啡的开发者在线工具小站",
    "description": "MD5 在线加密，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "MD5 在线加密"
    ],
    "featured": true
  },
  {
    "id": "urlcode",
    "name": "URL 网址 16 进制加密",
    "path": "/urlcode",
    "category": "crypto",
    "title": "URL 网址 16 进制加密 - 咖啡的开发者在线工具小站",
    "description": "URL 网址 16 进制加密，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "URL 网址 16 进制加密"
    ],
    "featured": false
  },
  {
    "id": "urlthunder",
    "name": "迅雷/旋风/快车专用链转换",
    "path": "/urlthunder",
    "category": "crypto",
    "title": "迅雷/旋风/快车专用链转换 - 咖啡的开发者在线工具小站",
    "description": "迅雷/旋风/快车专用链转换，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "迅雷/旋风/快车专用链转换"
    ],
    "featured": false
  },
  {
    "id": "base64",
    "name": "Base64 编码与解码",
    "path": "/base64",
    "category": "crypto",
    "title": "Base64 编码与解码 - 咖啡的开发者在线工具小站",
    "description": "Base64 编码与解码，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "Base64 编码与解码"
    ],
    "featured": true
  },
  {
    "id": "escape",
    "name": "Escape / Unescape 编解码",
    "path": "/escape",
    "category": "crypto",
    "title": "Escape / Unescape 编解码 - 咖啡的开发者在线工具小站",
    "description": "Escape / Unescape 编解码，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "Escape / Unescape 编解码"
    ],
    "featured": false
  },
  {
    "id": "deencrypt",
    "name": "对称可逆加密算法工具",
    "path": "/deencrypt",
    "category": "crypto",
    "title": "对称可逆加密算法工具 - 咖啡的开发者在线工具小站",
    "description": "对称可逆加密算法工具，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "对称可逆加密算法工具"
    ],
    "featured": false
  },
  {
    "id": "aesencrypt",
    "name": "AES 加密与解密",
    "path": "/aesencrypt",
    "category": "crypto",
    "title": "AES 加密与解密 - 咖啡的开发者在线工具小站",
    "description": "AES 加密与解密，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "AES 加密与解密"
    ],
    "featured": false
  },
  {
    "id": "desencrypt",
    "name": "DES 加密与解密",
    "path": "/desencrypt",
    "category": "crypto",
    "title": "DES 加密与解密 - 咖啡的开发者在线工具小站",
    "description": "DES 加密与解密，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "DES 加密与解密"
    ],
    "featured": false
  },
  {
    "id": "rc4encrypt",
    "name": "RC4 加密与解密",
    "path": "/rc4encrypt",
    "category": "crypto",
    "title": "RC4 加密与解密 - 咖啡的开发者在线工具小站",
    "description": "RC4 加密与解密，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "RC4 加密与解密"
    ],
    "featured": false
  },
  {
    "id": "rabbitencrypt",
    "name": "Rabbit 加密与解密",
    "path": "/rabbitencrypt",
    "category": "crypto",
    "title": "Rabbit 加密与解密 - 咖啡的开发者在线工具小站",
    "description": "Rabbit 加密与解密，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "Rabbit 加密与解密"
    ],
    "featured": false
  },
  {
    "id": "tripledes",
    "name": "TripleDES (3DES) 加密解密",
    "path": "/tripledes",
    "category": "crypto",
    "title": "TripleDES (3DES) 加密解密 - 咖啡的开发者在线工具小站",
    "description": "TripleDES (3DES) 加密解密，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "TripleDES (3DES) 加密解密"
    ],
    "featured": false
  },
  {
    "id": "shaencrypt",
    "name": "SHA 系列哈希散列加密",
    "path": "/shaencrypt",
    "category": "crypto",
    "title": "SHA 系列哈希散列加密 - 咖啡的开发者在线工具小站",
    "description": "SHA 系列哈希散列加密，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "SHA 系列哈希散列加密"
    ],
    "featured": false
  },
  {
    "id": "allencrypt",
    "name": "全算法哈希散列大全",
    "path": "/allencrypt",
    "category": "crypto",
    "title": "全算法哈希散列大全 - 咖啡的开发者在线工具小站",
    "description": "全算法哈希散列大全，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "全算法哈希散列大全"
    ],
    "featured": false
  },
  {
    "id": "morse",
    "name": "摩尔斯电码加解密",
    "path": "/morse",
    "category": "crypto",
    "title": "摩尔斯电码加解密 - 咖啡的开发者在线工具小站",
    "description": "摩尔斯电码加解密，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "摩尔斯电码加解密"
    ],
    "featured": false
  },
  {
    "id": "password",
    "name": "随机强密码生成器",
    "path": "/password",
    "category": "crypto",
    "title": "随机强密码生成器 - 咖啡的开发者在线工具小站",
    "description": "随机强密码生成器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "随机强密码生成器"
    ],
    "featured": false
  },
  {
    "id": "uuid",
    "name": "UUID 在线生成器",
    "path": "/uuid",
    "category": "crypto",
    "title": "UUID 在线生成器 - 咖啡的开发者在线工具小站",
    "description": "UUID 在线生成器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "UUID 在线生成器"
    ],
    "featured": false
  },
  {
    "id": "guid",
    "name": "GUID 在线生成器",
    "path": "/guid",
    "category": "crypto",
    "title": "GUID 在线生成器 - 咖啡的开发者在线工具小站",
    "description": "GUID 在线生成器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "GUID 在线生成器"
    ],
    "featured": false
  },
  {
    "id": "htpasswd",
    "name": "Apache htpasswd 密码生成",
    "path": "/htpasswd",
    "category": "crypto",
    "title": "Apache htpasswd 密码生成 - 咖啡的开发者在线工具小站",
    "description": "Apache htpasswd 密码生成，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "Apache htpasswd 密码生成"
    ],
    "featured": false
  },
  {
    "id": "barcode",
    "name": "条形码与二维码生成器",
    "path": "/barcode",
    "category": "crypto",
    "title": "条形码与二维码生成器 - 咖啡的开发者在线工具小站",
    "description": "条形码与二维码生成器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "条形码与二维码生成器"
    ],
    "featured": false
  },
  {
    "id": "ip2long",
    "name": "IP 地址与数字互转",
    "path": "/ip2long",
    "category": "crypto",
    "title": "IP 地址与数字互转 - 咖啡的开发者在线工具小站",
    "description": "IP 地址与数字互转，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "IP 地址与数字互转"
    ],
    "featured": false
  },
  {
    "id": "img2base64",
    "name": "图片与 Base64 互转",
    "path": "/img2base64",
    "category": "crypto",
    "title": "图片与 Base64 互转 - 咖啡的开发者在线工具小站",
    "description": "图片与 Base64 互转，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "图片与 Base64 互转"
    ],
    "featured": false
  },
  {
    "id": "utf8",
    "name": "UTF-8 与 GBK 转换",
    "path": "/utf8",
    "category": "crypto",
    "title": "UTF-8 与 GBK 转换 - 咖啡的开发者在线工具小站",
    "description": "UTF-8 与 GBK 转换，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "UTF-8 与 GBK 转换"
    ],
    "featured": false
  },
  {
    "id": "unicode",
    "name": "Unicode / ASCII 转换",
    "path": "/unicode",
    "category": "crypto",
    "title": "Unicode / ASCII 转换 - 咖啡的开发者在线工具小站",
    "description": "Unicode / ASCII 转换，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "Unicode / ASCII 转换"
    ],
    "featured": false
  },
  {
    "id": "ascii",
    "name": "ASCII 编码与解码",
    "path": "/ascii",
    "category": "crypto",
    "title": "ASCII 编码与解码 - 咖啡的开发者在线工具小站",
    "description": "ASCII 编码与解码，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "ASCII 编码与解码"
    ],
    "featured": false
  },
  {
    "id": "urlencode",
    "name": "URL 编码与解码",
    "path": "/urlencode",
    "category": "crypto",
    "title": "URL 编码与解码 - 咖啡的开发者在线工具小站",
    "description": "URL 编码与解码，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "URL 编码与解码"
    ],
    "featured": false
  },
  {
    "id": "navtiveunicode",
    "name": "Native / Unicode 转换",
    "path": "/navtiveunicode",
    "category": "crypto",
    "title": "Native / Unicode 转换 - 咖啡的开发者在线工具小站",
    "description": "Native / Unicode 转换，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "Native / Unicode 转换"
    ],
    "featured": false
  },
  {
    "id": "keyboardcode",
    "name": "KeyCode 键盘按键码",
    "path": "/keyboardcode",
    "category": "crypto",
    "title": "KeyCode 键盘按键码 - 咖啡的开发者在线工具小站",
    "description": "KeyCode 键盘按键码，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "KeyCode 键盘按键码"
    ],
    "featured": false
  },
  {
    "id": "androidkeycode",
    "name": "Android KeyCode 对应表",
    "path": "/androidkeycode",
    "category": "crypto",
    "title": "Android KeyCode 对应表 - 咖啡的开发者在线工具小站",
    "description": "Android KeyCode 对应表，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "Android KeyCode 对应表"
    ],
    "featured": false
  },
  {
    "id": "keyboardtest",
    "name": "键盘按键在线测试工具",
    "path": "/keyboardtest",
    "category": "crypto",
    "title": "键盘按键在线测试工具 - 咖啡的开发者在线工具小站",
    "description": "键盘按键在线测试工具，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "键盘按键在线测试工具"
    ],
    "featured": false
  },
  {
    "id": "editor",
    "name": "HTML 在线富文本编辑器",
    "path": "/editor",
    "category": "text",
    "title": "HTML 在线富文本编辑器 - 咖啡的开发者在线工具小站",
    "description": "HTML 在线富文本编辑器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "HTML 在线富文本编辑器"
    ],
    "featured": false
  },
  {
    "id": "autoformat",
    "name": "文章内容一键自动排版",
    "path": "/autoformat",
    "category": "text",
    "title": "文章内容一键自动排版 - 咖啡的开发者在线工具小站",
    "description": "文章内容一键自动排版，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "文章内容一键自动排版"
    ],
    "featured": false
  },
  {
    "id": "caiji",
    "name": "网页正文内容抓取",
    "path": "/caiji",
    "category": "text",
    "title": "网页正文内容抓取 - 咖啡的开发者在线工具小站",
    "description": "网页正文内容抓取，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "网页正文内容抓取"
    ],
    "featured": false
  },
  {
    "id": "jianfan",
    "name": "汉字简繁体转换",
    "path": "/jianfan",
    "category": "text",
    "title": "汉字简繁体转换 - 咖啡的开发者在线工具小站",
    "description": "汉字简繁体转换，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "汉字简繁体转换"
    ],
    "featured": false
  },
  {
    "id": "pinyin",
    "name": "汉字转拼音工具",
    "path": "/pinyin",
    "category": "text",
    "title": "汉字转拼音工具 - 咖啡的开发者在线工具小站",
    "description": "汉字转拼音工具，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "汉字转拼音工具"
    ],
    "featured": false
  },
  {
    "id": "huoxingwen",
    "name": "火星文在线转换器",
    "path": "/huoxingwen",
    "category": "text",
    "title": "火星文在线转换器 - 咖啡的开发者在线工具小站",
    "description": "火星文在线转换器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "火星文在线转换器"
    ],
    "featured": false
  },
  {
    "id": "txtreplace",
    "name": "文本批量查找替换",
    "path": "/txtreplace",
    "category": "text",
    "title": "文本批量查找替换 - 咖啡的开发者在线工具小站",
    "description": "文本批量查找替换，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "文本批量查找替换"
    ],
    "featured": false
  },
  {
    "id": "textdiff",
    "name": "文本内容差异对比 (Diff)",
    "path": "/textdiff",
    "category": "text",
    "title": "文本内容差异对比 (Diff) - 咖啡的开发者在线工具小站",
    "description": "文本内容差异对比 (Diff)，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "文本内容差异对比 (Diff)"
    ],
    "featured": true
  },
  {
    "id": "txtcount",
    "name": "字数与字符统计工具",
    "path": "/txtcount",
    "category": "text",
    "title": "字数与字符统计工具 - 咖啡的开发者在线工具小站",
    "description": "字数与字符统计工具，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "字数与字符统计工具"
    ],
    "featured": false
  },
  {
    "id": "shupai",
    "name": "传统古风文字竖排工具",
    "path": "/shupai",
    "category": "text",
    "title": "传统古风文字竖排工具 - 咖啡的开发者在线工具小站",
    "description": "传统古风文字竖排工具，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "传统古风文字竖排工具"
    ],
    "featured": false
  },
  {
    "id": "textflip",
    "name": "文字倒序与翻转工具",
    "path": "/textflip",
    "category": "text",
    "title": "文字倒序与翻转工具 - 咖啡的开发者在线工具小站",
    "description": "文字倒序与翻转工具，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "文字倒序与翻转工具"
    ],
    "featured": false
  },
  {
    "id": "quchong",
    "name": "文本去重与行排序",
    "path": "/quchong",
    "category": "text",
    "title": "文本去重与行排序 - 咖啡的开发者在线工具小站",
    "description": "文本去重与行排序，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "文本去重与行排序"
    ],
    "featured": false
  },
  {
    "id": "wenzitexiao",
    "name": "特殊文字效果生成器",
    "path": "/wenzitexiao",
    "category": "text",
    "title": "特殊文字效果生成器 - 咖啡的开发者在线工具小站",
    "description": "特殊文字效果生成器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "特殊文字效果生成器"
    ],
    "featured": false
  },
  {
    "id": "zipstringtext",
    "name": "字符串压缩与去空格",
    "path": "/zipstringtext",
    "category": "text",
    "title": "字符串压缩与去空格 - 咖啡的开发者在线工具小站",
    "description": "字符串压缩与去空格，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "字符串压缩与去空格"
    ],
    "featured": false
  },
  {
    "id": "camelcase",
    "name": "驼峰与下划线命名互转",
    "path": "/camelcase",
    "category": "text",
    "title": "驼峰与下划线命名互转 - 咖啡的开发者在线工具小站",
    "description": "驼峰与下划线命名互转，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "驼峰与下划线命名互转"
    ],
    "featured": false
  },
  {
    "id": "quanbaojiao",
    "name": "全角与半角转换",
    "path": "/quanbaojiao",
    "category": "text",
    "title": "全角与半角转换 - 咖啡的开发者在线工具小站",
    "description": "全角与半角转换，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "全角与半角转换"
    ],
    "featured": false
  },
  {
    "id": "enlower",
    "name": "英文字母大小写转换",
    "path": "/enlower",
    "category": "text",
    "title": "英文字母大小写转换 - 咖啡的开发者在线工具小站",
    "description": "英文字母大小写转换，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "英文字母大小写转换"
    ],
    "featured": false
  },
  {
    "id": "rmbdaxie",
    "name": "人民币金额大写转换",
    "path": "/rmbdaxie",
    "category": "text",
    "title": "人民币金额大写转换 - 咖啡的开发者在线工具小站",
    "description": "人民币金额大写转换，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "人民币金额大写转换"
    ],
    "featured": false
  },
  {
    "id": "random",
    "name": "随机数与随机字符生成器",
    "path": "/random",
    "category": "text",
    "title": "随机数与随机字符生成器 - 咖啡的开发者在线工具小站",
    "description": "随机数与随机字符生成器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "随机数与随机字符生成器"
    ],
    "featured": false
  },
  {
    "id": "unixtime",
    "name": "Unix 时间戳在线转换",
    "path": "/unixtime",
    "category": "text",
    "title": "Unix 时间戳在线转换 - 咖啡的开发者在线工具小站",
    "description": "Unix 时间戳在线转换，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "Unix 时间戳在线转换"
    ],
    "featured": true
  },
  {
    "id": "hexconvert",
    "name": "常用进制转换工具",
    "path": "/hexconvert",
    "category": "text",
    "title": "常用进制转换工具 - 咖啡的开发者在线工具小站",
    "description": "常用进制转换工具，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "常用进制转换工具"
    ],
    "featured": false
  },
  {
    "id": "hexrgb",
    "name": "RGB 颜色值在线转换",
    "path": "/hexrgb",
    "category": "text",
    "title": "RGB 颜色值在线转换 - 咖啡的开发者在线工具小站",
    "description": "RGB 颜色值在线转换，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "RGB 颜色值在线转换"
    ],
    "featured": false
  },
  {
    "id": "ip",
    "name": "IP 地址归属地查询",
    "path": "/ip",
    "category": "network",
    "title": "IP 地址归属地查询 - 咖啡的开发者在线工具小站",
    "description": "IP 地址归属地查询，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "IP 地址归属地查询"
    ],
    "featured": true
  },
  {
    "id": "websocket",
    "name": "WebSocket 在线测试客户端",
    "path": "/websocket",
    "category": "network",
    "title": "WebSocket 在线测试客户端 - 咖啡的开发者在线工具小站",
    "description": "WebSocket 在线测试客户端，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "WebSocket 在线测试客户端"
    ],
    "featured": false
  },
  {
    "id": "browserinfo",
    "name": "浏览器与客户端信息探测",
    "path": "/browserinfo",
    "category": "network",
    "title": "浏览器与客户端信息探测 - 咖啡的开发者在线工具小站",
    "description": "浏览器与客户端信息探测，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "浏览器与客户端信息探测"
    ],
    "featured": false
  },
  {
    "id": "dns",
    "name": "国内主要公共 DNS 汇总",
    "path": "/dns",
    "category": "network",
    "title": "国内主要公共 DNS 汇总 - 咖啡的开发者在线工具小站",
    "description": "国内主要公共 DNS 汇总，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "国内主要公共 DNS 汇总"
    ],
    "featured": false,
    "hidden": true
  },
  {
    "id": "alldns",
    "name": "全球与各地区 DNS 汇总",
    "path": "/alldns",
    "category": "network",
    "title": "全球与各地区 DNS 汇总 - 咖啡的开发者在线工具小站",
    "description": "全球与各地区 DNS 汇总，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "全球与各地区 DNS 汇总"
    ],
    "featured": false
  },
  {
    "id": "dnsdx",
    "name": "中国电信各省 DNS 大全",
    "path": "/dnsdx",
    "category": "network",
    "title": "中国电信各省 DNS 大全 - 咖啡的开发者在线工具小站",
    "description": "中国电信各省 DNS 大全，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "中国电信各省 DNS 大全"
    ],
    "featured": false
  },
  {
    "id": "dnslt",
    "name": "中国联通各省 DNS 大全",
    "path": "/dnslt",
    "category": "network",
    "title": "中国联通各省 DNS 大全 - 咖啡的开发者在线工具小站",
    "description": "中国联通各省 DNS 大全，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "中国联通各省 DNS 大全"
    ],
    "featured": false
  },
  {
    "id": "dnsyd",
    "name": "中国移动各省 DNS 大全",
    "path": "/dnsyd",
    "category": "network",
    "title": "中国移动各省 DNS 大全 - 咖啡的开发者在线工具小站",
    "description": "中国移动各省 DNS 大全，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "中国移动各省 DNS 大全"
    ],
    "featured": false
  },
  {
    "id": "dnstt",
    "name": "中国铁通公共 DNS 大全",
    "path": "/dnstt",
    "category": "network",
    "title": "中国铁通公共 DNS 大全 - 咖啡的开发者在线工具小站",
    "description": "中国铁通公共 DNS 大全，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "中国铁通公共 DNS 大全"
    ],
    "featured": false
  },
  {
    "id": "dnsedu",
    "name": "全国教育网 DNS 汇总",
    "path": "/dnsedu",
    "category": "network",
    "title": "全国教育网 DNS 汇总 - 咖啡的开发者在线工具小站",
    "description": "全国教育网 DNS 汇总，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "全国教育网 DNS 汇总"
    ],
    "featured": false
  },
  {
    "id": "dnsusa",
    "name": "海外与美国公共 DNS",
    "path": "/dnsusa",
    "category": "network",
    "title": "海外与美国公共 DNS - 咖啡的开发者在线工具小站",
    "description": "海外与美国公共 DNS，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "海外与美国公共 DNS"
    ],
    "featured": false
  },
  {
    "id": "checkweixin",
    "name": "微信域名拦截封禁检测",
    "path": "/checkweixin",
    "category": "webmaster",
    "title": "微信域名拦截封禁检测 - 咖啡的开发者在线工具小站",
    "description": "微信域名拦截封禁检测，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "微信域名拦截封禁检测"
    ],
    "featured": false,
    "hidden": true
  },
  {
    "id": "htaccess2nginx",
    "name": ".htaccess 转 Nginx 规则",
    "path": "/htaccess2nginx",
    "category": "webmaster",
    "title": ".htaccess 转 Nginx 规则 - 咖啡的开发者在线工具小站",
    "description": ".htaccess 转 Nginx 规则，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      ".htaccess 转 Nginx 规则"
    ],
    "featured": false
  },
  {
    "id": "shortcut",
    "name": "生成桌面快捷方式 (.url)",
    "path": "/shortcut",
    "category": "webmaster",
    "title": "生成桌面快捷方式 (.url) - 咖啡的开发者在线工具小站",
    "description": "生成桌面快捷方式 (.url)，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "生成桌面快捷方式 (.url)"
    ],
    "featured": false
  },
  {
    "id": "px2rem",
    "name": "px 与 rem / vw 换算器",
    "path": "/px2rem",
    "category": "webmaster",
    "title": "px 与 rem / vw 换算器 - 咖啡的开发者在线工具小站",
    "description": "px 与 rem / vw 换算器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "px 与 rem / vw 换算器"
    ],
    "featured": false
  },
  {
    "id": "favicon",
    "name": "Favicon 多尺寸 ICO 制作",
    "path": "/favicon",
    "category": "webmaster",
    "title": "Favicon 多尺寸 ICO 制作 - 咖啡的开发者在线工具小站",
    "description": "Favicon 多尺寸 ICO 制作，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "Favicon 多尺寸 ICO 制作"
    ],
    "featured": true
  },
  {
    "id": "createmeta",
    "name": "SEO Meta 标签生成器",
    "path": "/createmeta",
    "category": "webmaster",
    "title": "SEO Meta 标签生成器 - 咖啡的开发者在线工具小站",
    "description": "SEO Meta 标签生成器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "SEO Meta 标签生成器"
    ],
    "featured": false
  },
  {
    "id": "refresh",
    "name": "网页自动定时刷新器",
    "path": "/refresh",
    "category": "webmaster",
    "title": "网页自动定时刷新器 - 咖啡的开发者在线工具小站",
    "description": "网页自动定时刷新器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "网页自动定时刷新器"
    ],
    "featured": false,
    "hidden": true
  },
  {
    "id": "tiaoseban",
    "name": "在线调色板与配色工具",
    "path": "/tiaoseban",
    "category": "webmaster",
    "title": "在线调色板与配色工具 - 咖啡的开发者在线工具小站",
    "description": "在线调色板与配色工具，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "在线调色板与配色工具"
    ],
    "featured": false
  },
  {
    "id": "gzip",
    "name": "网站 Gzip 压缩检测",
    "path": "/gzip",
    "category": "webmaster",
    "title": "网站 Gzip 压缩检测 - 咖啡的开发者在线工具小站",
    "description": "网站 Gzip 压缩检测，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "网站 Gzip 压缩检测"
    ],
    "featured": false,
    "hidden": true
  },
  {
    "id": "checkurl",
    "name": "网站死链检测工具",
    "path": "/checkurl",
    "category": "webmaster",
    "title": "网站死链检测工具 - 咖啡的开发者在线工具小站",
    "description": "网站死链检测工具，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "网站死链检测工具"
    ],
    "featured": false,
    "hidden": true
  },
  {
    "id": "whois",
    "name": "WHOIS 域名信息查询",
    "path": "/whois",
    "category": "webmaster",
    "title": "WHOIS 域名信息查询 - 咖啡的开发者在线工具小站",
    "description": "WHOIS 域名信息查询，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "WHOIS 域名信息查询"
    ],
    "featured": false
  },
  {
    "id": "chaicp",
    "name": "网站 ICP 备案查询",
    "path": "/chaicp",
    "category": "webmaster",
    "title": "网站 ICP 备案查询 - 咖啡的开发者在线工具小站",
    "description": "网站 ICP 备案查询，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "网站 ICP 备案查询"
    ],
    "featured": false,
    "hidden": true
  },
  {
    "id": "chameta",
    "name": "网页 Meta 标签 SEO 诊断",
    "path": "/chameta",
    "category": "webmaster",
    "title": "网页 Meta 标签 SEO 诊断 - 咖啡的开发者在线工具小站",
    "description": "网页 Meta 标签 SEO 诊断，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "网页 Meta 标签 SEO 诊断"
    ],
    "featured": false
  },
  {
    "id": "checkkeyword",
    "name": "网页关键词密度分析",
    "path": "/checkkeyword",
    "category": "webmaster",
    "title": "网页关键词密度分析 - 咖啡的开发者在线工具小站",
    "description": "网页关键词密度分析，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "网页关键词密度分析"
    ],
    "featured": false,
    "hidden": true
  },
  {
    "id": "webstatus",
    "name": "HTTP 状态码查询",
    "path": "/webstatus",
    "category": "webmaster",
    "title": "HTTP 状态码查询 - 咖啡的开发者在线工具小站",
    "description": "HTTP 状态码查询，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "HTTP 状态码查询"
    ],
    "featured": false
  },
  {
    "id": "nianlvli",
    "name": "年化利率与收益计算器",
    "path": "/nianlvli",
    "category": "calc",
    "title": "年化利率与收益计算器 - 咖啡的开发者在线工具小站",
    "description": "年化利率与收益计算器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "年化利率与收益计算器"
    ],
    "featured": false
  },
  {
    "id": "subnetmask",
    "name": "子网掩码与 CIDR 计算器",
    "path": "/subnetmask",
    "category": "calc",
    "title": "子网掩码与 CIDR 计算器 - 咖啡的开发者在线工具小站",
    "description": "子网掩码与 CIDR 计算器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "子网掩码与 CIDR 计算器"
    ],
    "featured": false
  },
  {
    "id": "calculator",
    "name": "在线科学计算器",
    "path": "/calculator",
    "category": "calc",
    "title": "在线科学计算器 - 咖啡的开发者在线工具小站",
    "description": "在线科学计算器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "在线科学计算器"
    ],
    "featured": true
  },
  {
    "id": "calcarea",
    "name": "面积单位换算器",
    "path": "/calcarea",
    "category": "calc",
    "title": "面积单位换算器 - 咖啡的开发者在线工具小站",
    "description": "面积单位换算器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "面积单位换算器"
    ],
    "featured": false
  },
  {
    "id": "calcheat",
    "name": "热量单位换算器",
    "path": "/calcheat",
    "category": "calc",
    "title": "热量单位换算器 - 咖啡的开发者在线工具小站",
    "description": "热量单位换算器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "热量单位换算器"
    ],
    "featured": false
  },
  {
    "id": "calcvolume",
    "name": "体积单位换算器",
    "path": "/calcvolume",
    "category": "calc",
    "title": "体积单位换算器 - 咖啡的开发者在线工具小站",
    "description": "体积单位换算器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "体积单位换算器"
    ],
    "featured": false
  },
  {
    "id": "calcpressure",
    "name": "压力单位换算器",
    "path": "/calcpressure",
    "category": "calc",
    "title": "压力单位换算器 - 咖啡的开发者在线工具小站",
    "description": "压力单位换算器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "压力单位换算器"
    ],
    "featured": false
  },
  {
    "id": "calcpower",
    "name": "功率单位换算器",
    "path": "/calcpower",
    "category": "calc",
    "title": "功率单位换算器 - 咖啡的开发者在线工具小站",
    "description": "功率单位换算器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "功率单位换算器"
    ],
    "featured": false
  },
  {
    "id": "calclength",
    "name": "长度单位换算器",
    "path": "/calclength",
    "category": "calc",
    "title": "长度单位换算器 - 咖啡的开发者在线工具小站",
    "description": "长度单位换算器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "长度单位换算器"
    ],
    "featured": false
  },
  {
    "id": "calctemperature",
    "name": "温度单位换算器",
    "path": "/calctemperature",
    "category": "calc",
    "title": "温度单位换算器 - 咖啡的开发者在线工具小站",
    "description": "温度单位换算器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "温度单位换算器"
    ],
    "featured": false
  },
  {
    "id": "calctime",
    "name": "时间单位换算器",
    "path": "/calctime",
    "category": "calc",
    "title": "时间单位换算器 - 咖啡的开发者在线工具小站",
    "description": "时间单位换算器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "时间单位换算器"
    ],
    "featured": false
  },
  {
    "id": "calcspeed",
    "name": "速度单位换算器",
    "path": "/calcspeed",
    "category": "calc",
    "title": "速度单位换算器 - 咖啡的开发者在线工具小站",
    "description": "速度单位换算器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "速度单位换算器"
    ],
    "featured": false
  },
  {
    "id": "calcangle",
    "name": "角度换算器",
    "path": "/calcangle",
    "category": "calc",
    "title": "角度换算器 - 咖啡的开发者在线工具小站",
    "description": "角度换算器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "角度换算器"
    ],
    "featured": false
  },
  {
    "id": "calcdata",
    "name": "数据大小单位换算器",
    "path": "/calcdata",
    "category": "calc",
    "title": "数据大小单位换算器 - 咖啡的开发者在线工具小站",
    "description": "数据大小单位换算器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "数据大小单位换算器"
    ],
    "featured": false
  },
  {
    "id": "calcthickness",
    "name": "密度单位换算器",
    "path": "/calcthickness",
    "category": "calc",
    "title": "密度单位换算器 - 咖啡的开发者在线工具小站",
    "description": "密度单位换算器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "密度单位换算器"
    ],
    "featured": false
  },
  {
    "id": "calcforce",
    "name": "力单位换算器",
    "path": "/calcforce",
    "category": "calc",
    "title": "力单位换算器 - 咖啡的开发者在线工具小站",
    "description": "力单位换算器，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "力单位换算器"
    ],
    "featured": false
  },
  {
    "id": "useragent",
    "name": "常用浏览器 User-Agent 库",
    "path": "/useragent",
    "category": "reference",
    "title": "常用浏览器 User-Agent 库 - 咖啡的开发者在线工具小站",
    "description": "常用浏览器 User-Agent 库，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "常用浏览器 User-Agent 库"
    ],
    "featured": false
  },
  {
    "id": "contenttype",
    "name": "Content-Type (MIME) 对照表",
    "path": "/contenttype",
    "category": "reference",
    "title": "Content-Type (MIME) 对照表 - 咖啡的开发者在线工具小站",
    "description": "Content-Type (MIME) 对照表，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "Content-Type (MIME) 对照表"
    ],
    "featured": false
  },
  {
    "id": "requestmethod",
    "name": "HTTP Request 请求方法大全",
    "path": "/requestmethod",
    "category": "reference",
    "title": "HTTP Request 请求方法大全 - 咖啡的开发者在线工具小站",
    "description": "HTTP Request 请求方法大全，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "HTTP Request 请求方法大全"
    ],
    "featured": false
  },
  {
    "id": "httpheader",
    "name": "HTTP 请求头大全",
    "path": "/httpheader",
    "category": "reference",
    "title": "HTTP 请求头大全 - 咖啡的开发者在线工具小站",
    "description": "HTTP 请求头大全，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "HTTP 请求头大全"
    ],
    "featured": false
  },
  {
    "id": "pagecode",
    "name": "HTTP 状态码详解对照表",
    "path": "/pagecode",
    "category": "reference",
    "title": "HTTP 状态码详解对照表 - 咖啡的开发者在线工具小站",
    "description": "HTTP 状态码详解对照表，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "HTTP 状态码详解对照表"
    ],
    "featured": false
  },
  {
    "id": "asciicode",
    "name": "ASCII 码完整对照表",
    "path": "/asciicode",
    "category": "reference",
    "title": "ASCII 码完整对照表 - 咖啡的开发者在线工具小站",
    "description": "ASCII 码完整对照表，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "ASCII 码完整对照表"
    ],
    "featured": false,
    "hidden": true
  },
  {
    "id": "htmlescapechar",
    "name": "HTML 特殊字符转义大全",
    "path": "/htmlescapechar",
    "category": "reference",
    "title": "HTML 特殊字符转义大全 - 咖啡的开发者在线工具小站",
    "description": "HTML 特殊字符转义大全，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "HTML 特殊字符转义大全"
    ],
    "featured": false
  },
  {
    "id": "ports",
    "name": "常见网络端口对照表",
    "path": "/ports",
    "category": "reference",
    "title": "常见网络端口对照表 - 咖啡的开发者在线工具小站",
    "description": "常见网络端口对照表，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "常见网络端口对照表"
    ],
    "featured": false
  },
  {
    "id": "bootstrapicon",
    "name": "矢量字体图标库速查",
    "path": "/bootstrapicon",
    "category": "reference",
    "title": "矢量字体图标库速查 - 咖啡的开发者在线工具小站",
    "description": "矢量字体图标库速查，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "矢量字体图标库速查"
    ],
    "featured": false,
    "hidden": true
  },
  {
    "id": "androidmanifest",
    "name": "Android Manifest 权限大全",
    "path": "/androidmanifest",
    "category": "reference",
    "title": "Android Manifest 权限大全 - 咖啡的开发者在线工具小站",
    "description": "Android Manifest 权限大全，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "Android Manifest 权限大全"
    ],
    "featured": false
  },
  {
    "id": "linuxcmd",
    "name": "Linux 常用命令速查手册",
    "path": "/linuxcmd",
    "category": "reference",
    "title": "Linux 常用命令速查手册 - 咖啡的开发者在线工具小站",
    "description": "Linux 常用命令速查手册，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "Linux 常用命令速查手册"
    ],
    "featured": false
  },
  {
    "id": "tuya",
    "name": "在线涂鸦画板与绘图",
    "path": "/tuya",
    "category": "reference",
    "title": "在线涂鸦画板与绘图 - 咖啡的开发者在线工具小站",
    "description": "在线涂鸦画板与绘图，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "在线涂鸦画板与绘图"
    ],
    "featured": false
  },
  {
    "id": "shizhong",
    "name": "在线时钟与倒计时",
    "path": "/shizhong",
    "category": "reference",
    "title": "在线时钟与倒计时 - 咖啡的开发者在线工具小站",
    "description": "在线时钟与倒计时，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "在线时钟与倒计时"
    ],
    "featured": false
  },
  {
    "id": "worldtime",
    "name": "世界各大城市时间查询",
    "path": "/worldtime",
    "category": "reference",
    "title": "世界各大城市时间查询 - 咖啡的开发者在线工具小站",
    "description": "世界各大城市时间查询，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "世界各大城市时间查询"
    ],
    "featured": false
  },
  {
    "id": "capital",
    "name": "世界各国首都速查",
    "path": "/capital",
    "category": "reference",
    "title": "世界各国首都速查 - 咖啡的开发者在线工具小站",
    "description": "世界各国首都速查，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "世界各国首都速查"
    ],
    "featured": false
  },
  {
    "id": "currency",
    "name": "世界各国货币与符号查询",
    "path": "/currency",
    "category": "reference",
    "title": "世界各国货币与符号查询 - 咖啡的开发者在线工具小站",
    "description": "世界各国货币与符号查询，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "世界各国货币与符号查询"
    ],
    "featured": false
  },
  {
    "id": "areacode",
    "name": "世界各国区号与时差查询",
    "path": "/areacode",
    "category": "reference",
    "title": "世界各国区号与时差查询 - 咖啡的开发者在线工具小站",
    "description": "世界各国区号与时差查询，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "世界各国区号与时差查询"
    ],
    "featured": false
  },
  {
    "id": "jieri",
    "name": "中国与世界节日大全",
    "path": "/jieri",
    "category": "reference",
    "title": "中国与世界节日大全 - 咖啡的开发者在线工具小站",
    "description": "中国与世界节日大全，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "中国与世界节日大全"
    ],
    "featured": false
  },
  {
    "id": "shaoshuminzu",
    "name": "全国少数民族分布查询",
    "path": "/shaoshuminzu",
    "category": "reference",
    "title": "全国少数民族分布查询 - 咖啡的开发者在线工具小站",
    "description": "全国少数民族分布查询，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "全国少数民族分布查询"
    ],
    "featured": false
  },
  {
    "id": "chaodai",
    "name": "中国历史朝代纪年表",
    "path": "/chaodai",
    "category": "reference",
    "title": "中国历史朝代纪年表 - 咖啡的开发者在线工具小站",
    "description": "中国历史朝代纪年表，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "中国历史朝代纪年表"
    ],
    "featured": false,
    "hidden": true
  },
  {
    "id": "tesufuhao",
    "name": "特殊符号与 Emoji 字符集",
    "path": "/tesufuhao",
    "category": "reference",
    "title": "特殊符号与 Emoji 字符集 - 咖啡的开发者在线工具小站",
    "description": "特殊符号与 Emoji 字符集，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "特殊符号与 Emoji 字符集"
    ],
    "featured": false
  },
  {
    "id": "lishishangdejintian",
    "name": "历史上的今天",
    "path": "/lishishangdejintian",
    "category": "reference",
    "title": "历史上的今天 - 咖啡的开发者在线工具小站",
    "description": "历史上的今天，提供高效便捷的在线处理与转换功能。",
    "keywords": [
      "历史上的今天"
    ],
    "featured": false,
    "hidden": true
  }
];

export const TOOLS_MAP = new Map<string, ToolMetadata>(
  TOOLS_CONFIG.map(tool => [tool.id, tool])
);

export const VISIBLE_TOOLS = TOOLS_CONFIG.filter((tool) => !tool.hidden);
