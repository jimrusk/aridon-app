import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Greenhouse Operations | Aridon Ag',
  description: 'Greenhouse planning and operations support for farms and ranches, inside the free Aridon Ag system.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
