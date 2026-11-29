import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Aridon Ag Pilot Company View | Aridon Ag',
  description: 'Company view for the Aridon Ag pilot: participating operations and their next actions.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
