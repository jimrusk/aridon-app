import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Rancher Network | Aridon Ag',
  description: 'The Aridon Ag Rancher Network connects ranchers with trusted help, peers and partners, starting with owner-approved need cards for water, funding, equipment and agronomic decisions. Free to join.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
