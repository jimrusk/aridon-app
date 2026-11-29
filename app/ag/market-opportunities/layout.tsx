import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Ranch Market Opportunities and Buyer Events | Aridon Ag',
  description: 'Find farmers markets, buyer events and producer opportunities for your ranch, then track every application, deadline and follow-up in one pipeline. Free as part of Aridon Ag.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
