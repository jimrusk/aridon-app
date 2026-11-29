import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Create a Need Card | Aridon Ag',
  description: 'Create an owner-approved need card before Aridon looks for a specialist, institution, peer or partner for your ranch. You control exactly what gets shared.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
