import type { Metadata } from 'next';
import './globals.css';
import { HandbookProvider } from '@/hooks/useHandbook';

export const metadata: Metadata = {
  title: 'Ranger Handbook CMS',
  description: 'Digital tactical handbook content management system',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <HandbookProvider>
          {children}
        </HandbookProvider>
      </body>
    </html>
  );
}
