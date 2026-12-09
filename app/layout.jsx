import './globals.css';

export const metadata = {
  title: "Soap Garden | Natural Handcrafted Skincare",
  description: "Explore Soap Garden’s handcrafted skincare, from face gels and body oils to lip balms and gifts.",
  icons: { icon: '/assets/soap-garden-icon.png' },
};

export const viewport = { themeColor: '#fff7f4', colorScheme: 'light dark', viewportFit: 'cover' };

const themeBootstrap = "(() => {\n  try {\n    const savedTheme = localStorage.getItem('soap-garden-theme');\n    if (savedTheme === 'dark' || savedTheme === 'light') {\n      document.documentElement.dataset.theme = savedTheme;\n    }\n  } catch {}\n})();";

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
