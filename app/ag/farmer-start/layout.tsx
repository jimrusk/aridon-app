import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Get Started as a Farmer or Rancher | Aridon Ag',
  description: 'Start with Aridon Ag: a free on-ramp for farmers and ranchers to organize records, finances and funding in one system.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
