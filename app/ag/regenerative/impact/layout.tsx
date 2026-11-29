import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Regenerative Impact and Readiness Evidence | Aridon Ag',
  description: 'Measure and record the impact of regenerative practices on your ranch, and keep readiness evidence organized for lenders, buyers and programs. Free as part of Aridon Ag.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
