import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Capital Fit for Farms and Ranches | Aridon Ag',
  description: 'Capital Fit matches a farm or ranch project to the right kind of capital: loans, cost share, grants or private capital, based on the operation\'s own records. Free as part of Aridon Ag.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
