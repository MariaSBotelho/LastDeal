import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Last Deal | Combate ao Desperdício de Alimentos',
  description: 'Conectando estabelecimentos e consumidores para reduzir o desperdício de alimentos no Barreiro, BH.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-gray-50 antialiased min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}