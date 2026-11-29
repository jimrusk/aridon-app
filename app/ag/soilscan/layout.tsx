import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Soil Scan | Aridon Ag',
  description: 'Soil Scan helps ranches organize soil records and readings into decisions about grazing, inputs and regenerative practice. Part of free Aridon Ag.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
