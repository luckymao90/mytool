import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CommandPalette } from '@/components/search/CommandPalette';
import { VISIBLE_TOOLS } from '@/config/tools.config';

const TOOL_COUNT = VISIBLE_TOOLS.length;

export const metadata: Metadata = {
  title: 'DevTools 小站 - 现代开发者全能在线工具箱',
  description: `提供 JSON 格式化、代码美化、加解密、文本 Diff、字数统计、单位换算、网络诊断等 ${TOOL_COUNT} 款好用的在线工具。`,
  keywords: ['在线工具', 'JSON格式化', 'MD5加密', 'Base64', '代码美化', '单位换算', '开发者工具箱'],
  authors: [{ name: 'DevTools' }],
  metadataBase: new URL('https://devtools.vercel.app'),
  openGraph: {
    title: 'DevTools 小站 - 现代开发者全能在线工具箱',
    description: `${TOOL_COUNT} 款开箱即用的极简开发者工具，0 延迟、完全免费、隐私安全。`,
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="bg-background text-foreground antialiased selection:bg-primary/20 selection:text-primary min-h-screen flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <Navbar />
          <CommandPalette />
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
