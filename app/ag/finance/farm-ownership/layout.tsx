import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Farm Ownership Pathways | Aridon Ag',
  description: 'Farm ownership pathways: the records, finances and funding steps between renting, leasing and owning farm or ranch land.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
