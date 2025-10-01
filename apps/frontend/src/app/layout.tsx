import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'File Sharing App',
  description: 'A production-ready file sharing application',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
