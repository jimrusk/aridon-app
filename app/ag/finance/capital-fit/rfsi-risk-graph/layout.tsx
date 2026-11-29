import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'RFSI Risk Graph | Aridon Ag',
  description: 'The RFSI risk graph: how regenerative food system investment risk is mapped for farms, ranches and their capital partners.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
