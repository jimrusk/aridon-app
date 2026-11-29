import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Farm to Health | Aridon Ag',
  description: 'Farm to Health connects ranch and farm production to nutrition and food-as-medicine programs, with the records to prove it. Part of free Aridon Ag.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
