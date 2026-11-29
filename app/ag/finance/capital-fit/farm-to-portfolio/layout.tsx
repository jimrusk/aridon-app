import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Farm to Portfolio | Aridon Ag',
  description: 'Farm to Portfolio shows how individual farm and ranch projects roll up into a portfolio view for capital partners.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
