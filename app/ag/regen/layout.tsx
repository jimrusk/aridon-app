import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Regenerative Ranching Start | Aridon Ag',
  description: 'A starting point for regenerative ranching records and planning inside the free Aridon Ag system.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
