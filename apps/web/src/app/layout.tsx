import type { ReactNode } from 'react';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="uz">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif', background: '#0b0d12', color: '#94a3b8' }}>
        {children}
      </body>
    </html>
  );
}
