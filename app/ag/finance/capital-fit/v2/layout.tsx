import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Capital Fit V2 | Aridon Ag',
  description: 'Capital Fit V2: the updated Aridon Ag view of matching ranch projects to loans, cost share and grant capital.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
