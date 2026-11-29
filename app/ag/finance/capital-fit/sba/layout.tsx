import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SBA Capital Fit for Farms and Ranches | Aridon Ag',
  description: 'How SBA lending fits a farm or ranch capital plan, and the records to have ready before you talk to a lender. Part of Aridon Ag Capital Fit.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
