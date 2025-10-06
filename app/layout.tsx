// ARQUIVO: app/layout.tsx

'use client'; 

import './globals.css';
// Importe o Provider
import { BookshelfProvider } from '@/lib/hooks/useBookshelf'; 

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // Usa o Provider para envolver toda a aplicação (children)
    <BookshelfProvider> 
      <html lang="pt-br">
        <body>
          {children}
        </body>
      </html>
    </BookshelfProvider>
  );
}