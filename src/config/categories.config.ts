export interface ToolCategory {
  id: string;
  name: string;
  enName: string;
  description: string;
  icon: string;
  color: string;
  bgGradient: string;
}

export const CATEGORIES: ToolCategory[] = [
  {
    id: 'json',
    name: 'JSON 工具',
    enName: 'JSON Tools',
    description: 'JSON 格式化、压缩、双屏校验、转 Go/Java/C#/YAML/XML/Excel 实体结构体',
    icon: 'Braces',
    color: 'text-amber-500',
    bgGradient: 'from-amber-500/10 to-amber-500/5',
  },
  {
    id: 'format',
    name: '格式化与代码转换',
    enName: 'Code Formatters & Converters',
    description: 'HTML/CSS/JS/SQL/PHP/Python 代码美化、HTML 转 JS/JSP/ASP、正则测试、RunJS 沙盒',
    icon: 'Code2',
    color: 'text-blue-500',
    bgGradient: 'from-blue-500/10 to-blue-500/5',
  },
  {
    id: 'crypto',
    name: '加解密与编码',
    enName: 'Crypto & Encoders',
    description: 'MD5/SHA/AES/DES 对称加密、Base64 文本图片互转、UUID/GUID、摩斯电码、密码生成器',
    icon: 'ShieldCheck',
    color: 'text-emerald-500',
    bgGradient: 'from-emerald-500/10 to-emerald-500/5',
  },
  {
    id: 'text',
    name: '文本与数据处理',
    enName: 'Text & Data Processing',
    description: '文章自动排版、文本 Diff 对比、字数统计、简繁转换、汉字拼音、去重、驼峰转换、时间戳',
    icon: 'FileText',
    color: 'text-purple-500',
    bgGradient: 'from-purple-500/10 to-purple-500/5',
  },
  {
    id: 'network',
    name: '网络与诊断',
    enName: 'Network & Diagnostics',
    description: 'IP 地址归属地定位、WebSocket 在线客户端测试、浏览器硬件信息探测、全国 DNS 汇总',
    icon: 'Globe',
    color: 'text-cyan-500',
    bgGradient: 'from-cyan-500/10 to-cyan-500/5',
  },
  {
    id: 'webmaster',
    name: '站长与 SEO 工具',
    enName: 'Webmaster & SEO',
    description: '微信域名拦截检测、Favicon 多尺寸制作、.htaccess 转 Nginx、WHOIS、Meta 标签诊断',
    icon: 'SearchCheck',
    color: 'text-rose-500',
    bgGradient: 'from-rose-500/10 to-rose-500/5',
  },
  {
    id: 'calc',
    name: '计算器与物理换算',
    enName: 'Calculators & Converters',
    description: '科学计算器、子网掩码 CIDR 计算、年化利率收益、13 类物理工程单位换算',
    icon: 'Calculator',
    color: 'text-orange-500',
    bgGradient: 'from-orange-500/10 to-orange-500/5',
  },
  {
    id: 'reference',
    name: '速查手册与趣味工具',
    enName: 'Cheat Sheets & Utilities',
    description: 'HTTP 状态码、MIME-Type、Linux 命令、ASCII 码、HTML 实体、在线涂鸦画板、世界时钟',
    icon: 'BookOpenCheck',
    color: 'text-indigo-500',
    bgGradient: 'from-indigo-500/10 to-indigo-500/5',
  },
];
