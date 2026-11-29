import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Agrifood Resilience Engine | Aridon Ag',
  description: 'The Agrifood Resilience Engine helps ranches forecast risk, compare water scenarios, test responses and verify results, turning long-range agrifood risk into farm-level economics. Free as part of Aridon Ag.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
