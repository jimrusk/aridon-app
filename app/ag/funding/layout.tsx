import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Agricultural Funding Management Software for Ranches | Aridon Ag',
  description: 'Agricultural funding management software that moves a ranch project from eligibility through evidence, application preparation and status tracking for USDA FSA loans, NRCS cost share, Rural Development and state programs. Free as part of Aridon Ag.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
