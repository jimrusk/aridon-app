import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AWG Gen 4 Atmospheric Water Generation | Aridon Ag',
  description: 'Aridon Ag AWG Gen 4: atmospheric water generation research for ranches and rural water resilience.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
