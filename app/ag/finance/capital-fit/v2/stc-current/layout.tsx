import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'STC Current Capital View | Aridon Ag',
  description: 'The current capital view for the Southwest Technology Campus project inside Aridon Ag Capital Fit.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
