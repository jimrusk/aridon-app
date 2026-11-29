import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'R&D Center Capital | Aridon Ag',
  description: 'Capital planning for the Aridon Ag R&D center: facilities and research capacity for ranch and water technology development.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
