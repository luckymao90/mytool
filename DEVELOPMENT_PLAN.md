# 咖啡的编程工具小站：Next.js + Vercel 现代化迁移全功能开发计划

> **分支**：`dev`  
> **目标平台**：Next.js 15 + Vercel  
> **设计理念**：现代极简极客风（Linear / Raycast 质感）、Bento Grid 便当盒布局、全局暗色模式、0ms 客户端即时响应、全自适应响应式

---

## 1. 技术栈体系 (Tech Stack)

| 层级 | 技术选型 | 版本/规范 | 用途与说明 |
| :--- | :--- | :--- | :--- |
| **核心框架** | **Next.js** | 15.x (App Router) | React 服务端组件 (RSC) + 客户端组件 (RCC) + Serverless Route Handlers |
| **开发语言** | **TypeScript** | 5.x | 全量静态类型安全保障，严格模式 |
| **样式与布局** | **Tailwind CSS** | 3.4.x / 4.x | 原子化 CSS，原生 Dark Mode、CSS 变量色彩体系、响应式断点 |
| **UI 组件库** | **shadcn/ui + Radix UI** | Latest | 无样式无头组件库，极高定制性与优秀的可访问性 (a11y) |
| **矢量图标** | **Lucide React** | Latest | 全局统一现代风格轻量矢量图标 (200+ 专用图标) |
| **动效系统** | **Framer Motion / Tailwind Animate** | Latest | 页面平滑过渡、卡片悬浮发光微动效、Modal 丝滑弹出 |
| **代码编辑器** | **Monaco Editor / CodeMirror 6** | Latest | VS Code 核心代码编辑器，提供语法高亮、折叠、缩进、行号与即时报错 |
| **代码高亮** | **Shiki / Prism.js** | Latest | 快速静态语法高亮着色，支持 30+ 编程语言 |
| **状态持久化** | **Zustand + LocalStorage** | Latest | 本地收藏夹 (Favorites)、历史记录 (History)、主题偏好，保护隐私 0 上传 |
| **核心工具引擎**| **Prettier / QuickType / Crypto-JS / WebCrypto / Pinyin-pro / OpenCC / Diff-match-patch** | Latest | 纯前端高效运行引擎，免服务器中转 |
| **测试与质量** | **Vitest / Jest + Next Build Test** | Latest | 核心算法单元测试、全页面路由可达性自测、TypeScript 类型严格检查 |
| **部署托管** | **Vercel** | Vercel Edge Network | 全球 CDN 边缘加速、Serverless 函数、动态 SEO 静态化、自动化 CI/CD |

---

## 2. 全量 162+ 功能点与模块划分矩阵 (Full Features Matrix)

### 模块一：JSON 实用工具全家桶 (13 项)

| 序号 | 工具标识 (路由) | 工具名称 | 功能描述 | 运行环境 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `/json` | **JSON 在线解析与格式化** | JSON 树形/代码格式化、压缩、转义/去转义、Unicode 互转、GET 参数提取 | 纯客户端 |
| 2 | `/jsonudview` | **JSON 格式化 (上下分屏)** | 上下双视窗代码对比、实时校验错误行号、格式美化 | 纯客户端 |
| 3 | `/jsonlrview` | **JSON 格式化 (左右分屏)** | 左右双视窗代码对比、层级高亮折叠、实时语法校验 | 纯客户端 |
| 4 | `/jsonzip` | **JSON 在线压缩与转义** | 一键单行压缩、转义双引号反斜杠、去除转义字符 | 纯客户端 |
| 5 | `/json2cs` | **JSON 转 C# Model 实体类** | 自动解析嵌套 JSON 并生成带属性标签的 C# 强类型类定义 | 纯客户端 |
| 6 | `/json2java` | **JSON 转 Java Bean / POJO** | 生成符合规范的 Java POJO 实体类，支持 Lombok / Getter Setter | 纯客户端 |
| 7 | `/json2go` | **JSON 转 Go Struct 结构体** | 生成严格对齐的 Golang struct，支持内联类型与 json tag | 纯客户端 |
| 8 | `/sql2java` | **SQL DDL 转 Java 实体类** | 解析 CREATE TABLE 语句并生成 Java Entity 与 JPA 实体 | 纯客户端 |
| 9 | `/json2xml` | **JSON 与 XML 互转** | 双向无损转换 JSON 与 XML，自动处理属性节点与 CDATA | 纯客户端 |
| 10 | `/excel2json` | **Excel / CSV 转 JSON** | 支持上传或粘贴 Excel / CSV 数据，一键转换并格式化为 JSON 数组 | 纯客户端 |
| 11 | `/json2excel` | **JSON 转 Excel / CSV** | 解析 JSON 扁平/嵌套结构，导出为可下载的 CSV 或 Excel 电子表格 | 纯客户端 |
| 12 | `/json2get` | **JSON 与 URL GET 参数互转** | JSON Object 与 `key1=val1&key2=val2` 查询字符串互转 | 纯客户端 |
| 13 | `/json2yaml` | **JSON 与 YAML 互转** | 双向解析转换 JSON 和 YAML，支持缩进深度自定义 | 纯客户端 |

---

### 模块二：代码格式化、转换与在线运行 (22 项)

| 序号 | 工具标识 (路由) | 工具名称 | 功能描述 | 运行环境 |
| :---: | :--- | :--- | :--- | :--- |
| 14 | `/formathtml` | **HTML 格式化与压缩** | HTML5 代码美化排版、去除多余空白/注释单行压缩 | 纯客户端 |
| 15 | `/formatcss` | **CSS 格式化与压缩** | CSS 规则排版、属性排序、去除换行压缩 | 纯客户端 |
| 16 | `/formatjs` | **JavaScript 格式化与压缩** | JS 代码规范化排版、AST 解析美化、Uglify/Minify 压缩 | 纯客户端 |
| 17 | `/endecodejs` | **JS 加密与解密** | JS Eval 混淆、Packer 混淆加密与快速一键解密还原 | 纯客户端 |
| 18 | `/confundirjs` | **JS 混合混淆加密** | 变量名混淆、字符编码隐藏、防爬虫安全加固 | 纯客户端 |
| 19 | `/formatsql` | **SQL 压缩与格式化** | SQL 查询语句排版、关键字大写、条件对齐、单行压缩 | 纯客户端 |
| 20 | `/formatphp` | **PHP 代码格式化** | PHP 代码缩进规范美化、PSR 风格排版 | 纯客户端 |
| 21 | `/formatxml` | **XML 格式化与压缩** | 格式化 XML 节点层级、清除空标签、单行压缩 | 纯客户端 |
| 22 | `/formatcs` | **C# 代码格式化** | C# 源代码排版、大括号风格与缩进规范 | 纯客户端 |
| 23 | `/formatjava` | **Java 代码格式化** | Java 代码标准缩进格式化与美化 | 纯客户端 |
| 24 | `/formatcsql` | **SQL 高级美化排版** | 支持 Oracle, MySQL, SQL Server 个性化复杂 SQL 排版 | 纯客户端 |
| 25 | `/formatpy` | **Python 代码格式化** | PEP8 风格缩进规范化、单双引号对齐 | 纯客户端 |
| 26 | `/formatruby` | **Ruby 代码格式化** | Ruby 语法缩进与代码美化 | 纯客户端 |
| 27 | `/formatc` | **C 语言代码格式化** | C 语言代码标准排版美化 | 纯客户端 |
| 28 | `/formatcpp` | **C++ 代码格式化** | C++ 现代语法排版与格式化 | 纯客户端 |
| 29 | `/formatperl` | **Perl 代码格式化** | Perl 脚本规范化排版 | 纯客户端 |
| 30 | `/formatvbs` | **VBScript 格式化** | VBS 脚本代码格式化与语法高亮 | 纯客户端 |
| 31 | `/html2js` | **HTML 转 JS 字符串** | 将 HTML 片段转换为 JS 拼接字符串或 `document.writeln()` | 纯客户端 |
| 32 | `/htmloutjs` | **HTML / JS 互相转换** | 网页 HTML 与 JavaScript 脚本互转 | 纯客户端 |
| 33 | `/htmlescape` | **HTML 实体转义工具** | `<, >, &, ", '` 等特殊符号与 HTML 实体相互转义 | 纯客户端 |
| 34 | `/html2cj` | **HTML 转 C# / JSP** | 将 HTML 转为 C# StringBuilder 或 JSP 嵌入字符串 | 纯客户端 |
| 35 | `/html2php` | **HTML 转 PHP 语法** | HTML 转换为 PHP `echo` 或 heredoc 代码 | 纯客户端 |
| 36 | `/html2all` | **HTML 转 ASP / Perl** | HTML 一键转为 ASP Response.Write 或 Perl 脚本 | 纯客户端 |
| 37 | `/htmlfromcsv` | **Excel/CSV 转 HTML 表格** | CSV / Excel 复制内容一键渲染并输出标准 `<table>` 代码 | 纯客户端 |
| 38 | `/htmltable` | **HTML 可视化表格生成器** | 交互式绘制行列、合并单元格、边框颜色、导出 HTML/CSS | 纯客户端 |
| 39 | `/html2ubb` | **HTML 与 UBB 互转** | 网页代码与论坛常用 UBB 代码双向转换 | 纯客户端 |
| 40 | `/htmlmarkdown`| **HTML 与 Markdown 互转** | 网页 HTML 与标准 Markdown 格式双向高保真转换 | 纯客户端 |
| 41 | `/regex` | **正则表达式测试器** | 实时匹配测试、修饰符配置、高亮匹配结果、捕获组分析 | 纯客户端 |
| 42 | `/regexcode` | **正则生成各语言代码** | 自动生成 JS, Python, Go, Java, PHP, C# 的正则匹配调用代码 | 纯客户端 |
| 43 | `/formatfilter` | **HTML 标签过滤清理器** | 自定义过滤 script, style, a, img 标签或提取纯文本 | 纯客户端 |
| 44 | `/regexdso` | **常用正则表达式大全** | 收集手机号、邮箱、身份证、IP、URL、汉字等常用正则模板 | 纯客户端 |
| 45 | `/regexsucha` | **正则表达式语法速查表** | 元字符、量词、边界符、零宽断言快速参考 | 纯客户端 |
| 46 | `/runjs` | **HTML/CSS/JS 在线运行沙盒** | 现代 iframe 安全沙盒，实时预览代码执行效果 | 纯客户端 |
| 47 | `/xpath` | **XPath 在线测试解析器** | 输入 HTML 与 XPath 表达式，精准提取节点属性与文本 | 纯客户端 |

---

### 模块三：加解密、哈希散列与编码转换 (22 项)

| 序号 | 工具标识 (路由) | 工具名称 | 功能描述 | 运行环境 |
| :---: | :--- | :--- | :--- | :--- |
| 48 | `/md5` | **MD5 在线加密** | 16位/32位、大写/小写 MD5 哈希即时生成 | 纯客户端 |
| 49 | `/urlcode` | **URL 网址 16 进制加密** | 网址转换为 16 进制转义格式 (`%xx`)，防拦截与安全跳转 | 纯客户端 |
| 50 | `/urlthunder` | **迅雷/旋风/快车专用链接转换**| 真实 HTTP/FTP 地址与 `thunder://`, `flashget://`, `qqdl://` 互转 | 纯客户端 |
| 51 | `/base64` | **Base64 编码与解码** | 文本 Base64 编码、解码，支持 UTF-8 与 GBK 字符 | 纯客户端 |
| 52 | `/escape` | **Escape / Unescape 编解码** | JavaScript 原生 escape 与 unescape 字符编码转换 | 纯客户端 |
| 53 | `/deencrypt` | **对称可逆加密算法大全** | 集中测试 AES, DES, RC4, Rabbit, TripleDES，支持自定义密钥与 IV | 纯客户端 |
| 54 | `/aesencrypt` | **AES 加密与解密** | AES-CBC/ECB/GCM 模式，128/192/256 位密钥，Base64/Hex 输出 | 纯客户端 |
| 55 | `/desencrypt` | **DES 加密与解密** | DES 对称加解密，支持自定义密钥与填充模式 | 纯客户端 |
| 56 | `/rc4encrypt` | **RC4 加密与解密** | RC4 流密码在线加密与解密 | 纯客户端 |
| 57 | `/rabbitencrypt`| **Rabbit 加密与解密** | 高性能 Rabbit 高速流加密算法测试 | 纯客户端 |
| 58 | `/tripledes` | **TripleDES (3DES) 加密解密** | 3重 DES 安全加密算法在线测试 | 纯客户端 |
| 59 | `/shaencrypt` | **SHA 系列哈希加密** | SHA1, SHA224, SHA256, SHA384, SHA512, SHA3 计算 | 纯客户端 |
| 60 | `/allencrypt` | **全算法哈希散列大全** | 单次输入，一键同时输出 MD5, SHA1/256/512, RIPEMD160, Hmac 结果 | 纯客户端 |
| 61 | `/morse` | **摩尔斯电码加解密** | 中英文文本与摩斯密码 (`··· －－－ ···`) 双向编解码 | 纯客户端 |
| 62 | `/password` | **高强度随机密码生成器** | 自定义长度、大写、小写、数字、特殊字符，批量生成高强度密码 | 纯客户端 |
| 63 | `/uuid` | **UUID 在线生成器** | 批量生成标准 UUID v4 (大小写、带横杠/去除横杠) | 纯客户端 |
| 64 | `/guid` | **GUID 全局唯一标识符生成** | 批量生成 Windows GUID 标准大写/小写唯一标识符 | 纯客户端 |
| 65 | `/htpasswd` | **Apache htpasswd 密码生成** | 生成用于 Nginx/Apache Basic Auth 的 MD5/Bcrypt/SHA 认证密码行 | 纯客户端 |
| 66 | `/barcode` | **条形码与二维码生成器** | 支持 Code128, EAN13, Code39 条形码与高清二维码实时生成导出 | 纯客户端 |
| 67 | `/ip2long` | **IP 地址与整型数字互转** | 点分十进制 IPv4 (`192.168.1.1`) 与 32 位十进制整型 (`3232235777`) 互转 | 纯客户端 |
| 68 | `/img2base64` | **图片与 Base64 互转** | 拖拽上传图片直接转为 DataURI / Base64，或 Base64 还原预览下载 | 纯客户端 |
| 69 | `/utf8` | **UTF-8 与 GBK 编码转换** | 字符编码集转换与 Hex 字节展示 | 纯客户端 |
| 70 | `/unicode` | **Unicode 与 ASCII 互转** | `\u4e2d\u6587` 与原始中文字符双向转换 | 纯客户端 |
| 71 | `/ascii` | **ASCII 文本编解码** | 文本转 10 进制 / 16 进制 / 2 进制 ASCII 码串 | 纯客户端 |
| 72 | `/urlencode` | **URL 编码与解码** | `encodeURIComponent` 与 `decodeURIComponent`，支持完整 URL 或参数 | 纯客户端 |
| 73 | `/navtiveunicode`| **Native / Unicode 批量转换** | Java properties 文件常用原生中文与 Unicode 转义字符互转 | 纯客户端 |
| 74 | `/keyboardcode` | **KeyCode 键盘按键码获取** | 实时按下键盘任意键，显示按键名称、Key Code、ASCII 码与 JS 事件属性 | 纯客户端 |
| 75 | `/androidkeycode`| **Android KeyCode 对应表** | 完整的 Android 按键键值 (KeyEvent.KEYCODE_*) 快速查询 | 纯客户端 |
| 76 | `/keyboardtest`| **在线键盘按键检测工具** | 交互式全键盘界面，敲击按键实时高亮响应，检测键位冲突与连击 | 纯客户端 |

---

### 模块四：文本与数据处理工具 (19 项)

| 序号 | 工具标识 (路由) | 工具名称 | 功能描述 | 运行环境 |
| :---: | :--- | :--- | :--- | :--- |
| 77 | `/editor` | **在线富文本 / Markdown 编辑器**| 支持富文本所见即所得排版、Markdown 实时渲染与 HTML 源码导出 | 纯客户端 |
| 78 | `/autoformat` | **文章内容一键自动排版** | 段首自动空两格、删除多余空行、修正标点符号、去除网页格式 | 纯客户端 |
| 79 | `/caiji` | **网页文章内容抓取与提取** | 输入网址抓取正文，自动剔除广告、样式与无关节点 | Serverless API |
| 80 | `/jianfan` | **汉字简繁体转换** | 中文简体、繁体（港台/标准）、日文汉字快速无损转换 | 纯客户端 |
| 81 | `/pinyin` | **汉字转拼音** | 中文转带声调拼音、无声调拼音、首字母提取，支持多音字 | 纯客户端 |
| 82 | `/huoxingwen` | **火星文 / 非主流字体转换** | 简体汉字与非主流火星文双向趣味互转 | 纯客户端 |
| 83 | `/txtreplace` | **文本批量查找与替换** | 支持普通文本或正则表达式全局批量查找、高亮并替换 | 纯客户端 |
| 84 | `/textdiff` | **文本内容差异对比 (Diff)** | 左右双栏或单栏逐行/逐字差异对比，高亮新增、修改与删除内容 | 纯客户端 |
| 85 | `/txtcount` | **字数与字符全维度统计** | 实时统计总字符、中文字数、英文单词、数字、标点符号、行数与预估阅读时间 | 纯客户端 |
| 86 | `/shupai` | **古籍传统古风竖排排版** | 现代文本一键转为自右向左竖排排版，支持添加古典花纹边框 | 纯客户端 |
| 87 | `/textflip` | **文字倒序与翻转工具** | 支持全文完全倒序、逐行倒序或镜像翻转 | 纯客户端 |
| 88 | `/quchong` | **文本去重与行排序** | 消除多行重复记录、去除首尾空格、支持升序/降序字典排序 | 纯客户端 |
| 89 | `/wenzitexiao` | **特殊文字效果生成器** | 生成带删除线、下划线、上标、波浪线、花体英文等社交特殊字体 | 纯客户端 |
| 90 | `/zipstringtext`| **字符串极简压缩与去空格** | 去除所有空格、换行、Tab 制表符，合并为单行紧凑文本 | 纯客户端 |
| 91 | `/camelcase` | **驼峰与下划线命名互转** | 批量转换 camelCase, PascalCase, snake_case, kebab-case, CONST_CASE | 纯客户端 |
| 92 | `/quanbaojiao` | **全角与半角字符互转** | 标点符号与字母在全角（宽字符）与半角之间快速切换 | 纯客户端 |
| 93 | `/enlower` | **英文字母大小写转换** | 全部大写、全部小写、单词首字母大写、句首大写 | 纯客户端 |
| 94 | `/rmbdaxie` | **人民币金额大写转换** | 数字金额 (`12345.67`) 转中文大写 (`壹万贰仟叁佰肆拾伍元陆角柒分`) | 纯客户端 |
| 95 | `/random` | **随机数与随机字符生成** | 自定义范围、数量、是否重复，一键生成随机数字与抽签列表 | 纯客户端 |
| 96 | `/unixtime` | **Unix 时间戳转换器** | 当前时间戳实时跳动、时间戳转北京时间/UTC、日期转秒/毫秒时间戳 | 纯客户端 |
| 97 | `/hexconvert` | **任意进制转换工具** | 2进制、8进制、10进制、16进制、32/36/58/62 进制任意互相转换 | 纯客户端 |
| 98 | `/hexrgb` | **颜色值 RGB / HEX / HSL 转换**| 16进制颜色 (`#3B82F6`)、RGB、RGBA、HSL 互转，集成调色盘取色 | 纯客户端 |

---

### 模块五：网络与诊断工具 (11 项)

| 序号 | 工具标识 (路由) | 工具名称 | 功能描述 | 运行环境 |
| :---: | :--- | :--- | :--- | :--- |
| 99 | `/ip` | **IP 地址归属地查询** | 查询本机真实公网 IP、外网 IP 归属地（国家/省份/城市/运营商）、DNS 域名解析 | Edge + Serverless |
| 100 | `/websocket` | **WebSocket 在线测试客户端** | 支持连接 ws/wss 服务端、自定义请求头、发送文本/JSON、接收实时日志消息 | 纯客户端 |
| 101 | `/browserinfo` | **客户端与浏览器信息探测** | 探测操作系统、浏览器内核、屏幕分辨率、色彩深度、WebGL/Canvas 硬件支持 | 纯客户端 |
| 102 | `/dns` | **国内主要公共 DNS 列表** | 汇集 114, AliDNS, DNSPod, Baidu, Google, Cloudflare DNS 详情与延迟评测 | 纯客户端 |
| 103 | `/alldns` | **全球与各地区 DNS 汇总** | 包含国内各省市主要网络运营商的官方 DNS 地址库 | 纯客户端 |
| 104 | `/dnsdx` | **中国电信各省 DNS 大全** | 全国 31 个省份中国电信官方公共 DNS 服务器 IP 列表 | 纯客户端 |
| 105 | `/dnslt` | **中国联通各省 DNS 大全** | 全国各省市中国联通主/备 DNS 解析服务器列表 | 纯客户端 |
| 106 | `/dnsyd` | **中国移动各省 DNS 大全** | 全国各省市中国移动 DNS 解析服务器 IP 汇总 | 纯客户端 |
| 107 | `/dnstt` | **中国铁通公共 DNS 大全** | 中国铁通骨干网公共 DNS 服务器地址列表 | 纯客户端 |
| 108 | `/dnsedu` | **全国教育网 CERNET DNS 汇总**| 清华、北大、中科大等高校教育网公共 DNS 列表 | 纯客户端 |
| 109 | `/dnsusa` | **海外与美国主流公共 DNS** | Google (8.8.8.8), Cloudflare (1.1.1.1), OpenDNS, Quad9 等权威节点 | 纯客户端 |

---

### 模块六：站长与 SEO 工具 (15 项)

| 序号 | 工具标识 (路由) | 工具名称 | 功能描述 | 运行环境 |
| :---: | :--- | :--- | :--- | :--- |
| 110 | `/checkweixin` | **微信域名拦截封禁检测** | 实时检测指定网址在微信内置浏览器中是否被安全拦截封禁 | Serverless API |
| 111 | `/htaccess2nginx`| **.htaccess 转 Nginx 规则** | 将 Apache RewriteRule 伪静态规则自动转换为 Nginx location rewrite 语法 | 纯客户端 |
| 112 | `/shortcut` | **Windows 桌面快捷方式生成** | 输入网址与网站名称，直接下载 `.url` 互联网快捷方式文件 | 纯客户端 (Blob) |
| 113 | `/px2rem` | **px 与 rem / vw 换算器** | 根据设计稿基准字号（如 16px/37.5px/75px），实现 px 与 rem/vw 自动批量换算 | 纯客户端 |
| 114 | `/favicon` | **Favicon 多尺寸 ICO 制作** | 上传图片自由裁切，自动生成 16x16/32x32/48x48/64x64/128x128 标清/高清 ICO 文件 | 纯客户端 (Canvas) |
| 115 | `/createmeta` | **SEO Meta 标签在线生成** | 快速生成 TDK、Viewport、Robots、OpenGraph、Twitter Cards 完整头部代码 | 纯客户端 |
| 116 | `/refresh` | **网页自动定时刷新器** | 在沙盒中按设定间隔（如每 5 秒）自动刷新指定网页，监控页面变动 | 纯客户端 |
| 117 | `/tiaoseban` | **在线调色板与配色方案** | 提供 Material Design, Tailwind 色板，RGB/HEX 渐变色生成与色盲模拟 | 纯客户端 |
| 118 | `/gzip` | **网站 Gzip / Brotli 压缩检测**| 探测目标网站是否开启 Gzip/Br 压缩、测量压缩前后体积与节省比例 | Serverless API |
| 119 | `/checkurl` | **网站死链检测与链接提取** | 递归抓取目标网页所有内外部超链接，批量检测 HTTP 状态码与死链 | Serverless API |
| 120 | `/whois` | **域名 WHOIS 信息查询** | 基于 RDAP 与 WHOIS 协议查询域名注册商、创建时间、过期时间、DNS 状态 | Serverless API |
| 121 | `/chaicp` | **网站 ICP 备案信息查询** | 查询域名的工业和信息化部备案号、主办单位性质与名称 | Serverless API |
| 122 | `/chameta` | **网页 Meta 标签 SEO 诊断** | 抓取目标网站并分析 Title/Keywords/Description 字符长度与 SEO 达标建议 | Serverless API |
| 123 | `/checkkeyword`| **网页关键词密度分析** | 提取网页正文字符，精准计算指定核心词出现的频次与占比百分比 | Serverless API |
| 124 | `/webstatus` | **HTTP 状态码与请求头诊断** | 探测目标 URL 返回的 HTTP 响应状态码、Server 类型、Response Headers 详细列表 | Serverless API |

---

### 模块七：计算器与全物理单位换算 (16 项)

| 序号 | 工具标识 (路由) | 工具名称 | 功能描述 | 运行环境 |
| :---: | :--- | :--- | :--- | :--- |
| 125 | `/nianlvli` | **利率与年化收益计算器** | 计算定期存款利息、理财年化收益率、复利终值与等额本息/本金还款 | 纯客户端 |
| 126 | `/subnetmask` | **子网掩码与 CIDR 计算器** | 输入 IP 与掩码位数（如 `/24`），计算可用主机范围、广播地址、网络号与通配符掩码 | 纯客户端 |
| 127 | `/calculator` | **在线科学计算器** | 支持四则运算、三角函数 (sin/cos/tan)、对数 (log/ln)、乘方开方与历史记录 | 纯客户端 |
| 128 | `/calcarea` | **面积单位换算器** | 平方米、平方千米、平方英尺、公亩、公顷、市亩、平方英里等互转 | 纯客户端 |
| 129 | `/calcheat` | **热量与能量单位换算器** | 焦耳 (J)、千卡/大卡 (kcal)、卡路里 (cal)、英热单位 (BTU)、千瓦时 (kWh) 互转 | 纯客户端 |
| 130 | `/calcvolume` | **体积与容积单位换算器** | 立方米、升 (L)、毫升 (mL)、加仑 (美制/英制)、立方英尺、桶等互转 | 纯客户端 |
| 131 | `/calcpressure`| **压力与压强单位换算器** | 帕斯卡 (Pa)、千帕 (kPa)、标准大气压 (atm)、巴 (bar)、毫米汞柱 (mmHg)、psi 互转 | 纯客户端 |
| 132 | `/calcpower` | **功率单位换算器** | 瓦特 (W)、千瓦 (kW)、公制马力 (PS)、英制马力 (HP)、千卡/秒 互转 | 纯客户端 |
| 133 | `/calclength` | **长度单位换算器** | 米 (m)、厘米、千米 (km)、英寸 (in)、英尺 (ft)、海里 (nmi)、市丈、市尺、光年 互转 | 纯客户端 |
| 134 | `/calctemperature`| **温度单位换算器** | 摄氏度 (°C)、华氏度 (°F)、开尔文 (K)、兰氏度 (°R)、列氏度 (°Re) 互转 | 纯客户端 |
| 135 | `/calctime` | **时间单位换算器** | 毫秒、秒、分、小时、天、周、月、年等全量时间跨度转换 | 纯客户端 |
| 136 | `/calcspeed` | **速度单位换算器** | 米/秒 (m/s)、千米/小时 (km/h)、节 (knot)、英里/小时 (mph)、马赫 (Mach)、光速 互转 | 纯客户端 |
| 137 | `/calcangle` | **角度与弧度换算器** | 角度 (°)、弧度 (rad)、百分度 (grad)、密位、圆周、分、秒 互转 | 纯客户端 |
| 138 | `/calcdata` | **计算机数据存储换算器** | Byte, KB, MB, GB, TB, PB, EB (1024 进制与 1000 进制对标转换) | 纯客户端 |
| 139 | `/calcthickness`| **密度单位换算器** | 克/立方厘米、千克/立方米、磅/立方英尺、磅/立方英寸 互转 | 纯客户端 |
| 140 | `/calcforce` | **力单位换算器** | 牛顿 (N)、千克力 (kgf)、达因 (dyn)、磅力 (lbf)、吨力 互转 | 纯客户端 |

---

### 模块八：对照列表与速查手册 (22 项)

| 序号 | 工具标识 (路由) | 工具名称 | 功能描述 | 运行环境 |
| :---: | :--- | :--- | :--- | :--- |
| 141 | `/useragent` | **常见浏览器 User-Agent 库** | Windows, Mac, iOS, Android, 爬虫 (Google/Baidu) 完整 UA 大全 | 纯客户端 |
| 142 | `/contenttype` | **Content-Type (MIME) 对照表** | 文件后缀名 (`.json`, `.pdf`, `.png` 等) 与标准 MIME-Type 快速检索 | 纯客户端 |
| 143 | `/requestmethod`| **HTTP Request 请求方法大全** | GET, POST, PUT, DELETE, PATCH, OPTIONS, HEAD, TRACE 规范与特性 | 纯客户端 |
| 144 | `/httpheader` | **HTTP 请求头与响应头速查** | Authorization, Cache-Control, CORS, Security Headers 完整说明 | 纯客户端 |
| 145 | `/pagecode` | **HTTP 状态码详解对照表** | 1xx ~ 5xx 全量状态码定义、应用场景与排错指南 (含模糊搜索) | 纯客户端 |
| 146 | `/asciicode` | **ASCII 码完整对照表** | 0 ~ 127/255 字符、十进制、十六进制、八进制、控制字符说明 | 纯客户端 |
| 147 | `/htmlescapechar`| **HTML 特殊字符实体大全** | 符号、数学运算符、希腊字母等 HTML 实体名与十进制编码对照 | 纯客户端 |
| 148 | `/ports` | **计算机常见端口大全** | 21, 22, 80, 443, 3306, 6379, 8080 等 100+ 常见服务端口说明 | 纯客户端 |
| 149 | `/bootstrapicon`| **现代矢量图标库速查** | 图标可视化检索、一键复制 SVG 与 JSX 代码 | 纯客户端 |
| 150 | `/androidmanifest`| **Android Manifest 权限大全** | Android 系统所有权限常量与用途中文对照查询 | 纯客户端 |
| 151 | `/linuxcmd` | **Linux 常用命令速查手册** | 文件操作、系统监控、网络管理、磁盘管理 200+ 常用 Linux 命令及示例 | 纯客户端 |
| 152 | `/tuya` | **在线涂鸦画板与画图** | HTML5 Canvas 涂鸦、调色板、笔刷粗细、橡皮擦、导出 PNG / SVG | 纯客户端 |
| 153 | `/shizhong` | **在线数字与模拟时钟** | 极简拟物与数字世界时钟、秒表、倒计时器 | 纯客户端 |
| 154 | `/worldtime` | **世界各大城市时间查询** | 伦敦、纽约、东京、巴黎、悉尼等全球时区与夏令时实时时钟 | 纯客户端 |
| 155 | `/capital` | **世界各国首都速查** | 亚洲、欧洲、美洲、非洲大洋洲各国国家名称与首都对照 | 纯客户端 |
| 156 | `/currency` | **世界各国货币与符号查询** | 各国法定货币名称、英文缩写 (USD, CNY, EUR, JPY) 与货币符号 | 纯客户端 |
| 157 | `/areacode` | **世界各国国际区号与时差** | 国际长途电话拨号区号与北京时间时差对照 | 纯客户端 |
| 158 | `/jieri` | **中国与世界节日大全** | 阳历节日、二十四节气、农历传统节日查询 | 纯客户端 |
| 159 | `/shaoshuminzu` | **全国少数民族分布查询** | 56 个民族名称、主要聚居省份与人口数据参考 | 纯客户端 |
| 160 | `/chaodai` | **中国历史朝代纪年表** | 夏商周至清代、民国各朝代起止年份、开国帝王与都城历史表 | 纯客户端 |
| 161 | `/tesufuhao` | **特殊符号与 Emoji 字符集** | 箭头、数学、标点、爱心、表情 Emoji 一键点击复制 | 纯客户端 |
| 162 | `/lishishangdejintian`| **历史上的今天** | 自动抓取并展示历史上今天发生的重大科技、历史与文化事件 | Serverless API |

---

## 3. 现代化 UI/UX 设计与工作台规范

### 3.1 视觉风格系统
1. **暗黑模式沉浸感 (Dark Mode)**：
   * 背景使用多层级暗色（Background: `#09090B`, Card: `#121215`, Border: `#27272A`），搭配 Subtle Glow 发光与精致细边框。
   * 支持通过顶栏或快捷键一键在「深色 (Dark)」、「浅色 (Light)」、「跟随系统 (System)」之间平滑切换。
2. **Bento Grid 现代化首页**：
   * 首页顶部展示「🌟 我的收藏」与「⏱️ 最近使用」（本地持久化存储）。
   * 8 大板块以便当盒网格排列，带有 Hover 浮起与渐变 Accent 图标。
3. **Raycast 风格全局命令面板 (`Cmd + K` / `Ctrl + K`)**：
   * 全局监听快捷键，支持拼音首字母（如输入 `json`、`md5`、`tf` 即搜驼峰转换）秒级过滤跳转。

### 3.2 统一工具工作台 (ToolLayout) 规范
所有工具统一继承通用的 `ToolLayout` 组件，标准布局包含：
* **Header 区域**：工具标题、小标签、一键加星收藏、快捷键提示。
* **Toolbar 操作栏**：
  * **一键复制 (Copy)**：带成功动效与 Floating Toast 提示。
  * **示例填入 (Sample)**：内置常见示例，点击即刻演示。
  * **清空 (Clear)**、**拖拽上传 (File Drop)**、**下载结果 (Export)**。
  * **视图切换 (View Modes)**：左右分栏、上下分栏、全屏模式。
* **Editor 区域**：代码类工具统一内嵌 Monaco / CodeMirror 6，支持智能高亮与行号。
* **Doc 说明卡片**：底部配备工具使用说明、算法原理、常见问题与 SEO 结构化数据。

---

## 4. 自行测试方案 (Self-Testing Plan)

开发完成后必须执行以下多维度自动化与交互自测：

```mermaid
graph TD
    Test1[1. TypeScript 静态类型全量检查<br>tsc --noEmit] --> Test2[2. Next.js 生产构建验证<br>npm run build]
    Test2 --> Test3[3. 核心算法单元测试<br>Vitest / Jest]
    Test3 --> Test4[4. 全量 162 路由可达性自测脚本<br>Automated Route Scanner]
    Test4 --> Test5[5. 暗黑/明亮模式切换与响应式自测<br>Viewport & Dark/Light Test]
    Test5 --> Test6[6. 最终 Git 提交至 dev 分支<br>git add & git commit]
```

1. **静态编译检查**：运行 `tsc --noEmit`，确保无任何 TypeScript 类型报错。
2. **生产打包构建**：运行 `npm run build`，确保所有 162+ 路由均能顺利静态生成 (SSG) 或编译为 Serverless Route。
3. **算法逻辑自测**：
   * JSON 转换器（JSON -> Go/Java/C#/YAML/XML）边界值测试。
   * 加解密（AES, MD5, SHA, Base64）准确性与互通性校验。
   * 物理单位换算精度校验。
4. **全路由自动化扫描**：编写自动探测脚本，对所有 162+ 个工具路由执行渲染探测，确认无 404 或运行时崩溃。
5. **UI 交互自测**：检查 Cmd+K 搜索、暗色模式切换、收藏夹持久化、剪贴板一键复制等核心交互。

---

## 5. Git 工作流与提交规范

* **分支**：`dev` 分支
* **提交信息格式**：
  * `feat: initialize Next.js 15 project with tailwind, shadcn, and modern design system`
  * `feat: implement all 162+ developer tools with Monaco editor and client engines`
  * `test: complete self-testing for all routes, engines, and production build`
  * `docs: add comprehensive development plan and migration spec`
