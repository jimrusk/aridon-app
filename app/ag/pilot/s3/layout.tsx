import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Aridon Ag Pilot | Aridon Ag',
  description: 'The Aridon Ag pilot workspace for participating ranches.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
