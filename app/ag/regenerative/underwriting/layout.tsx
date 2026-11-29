import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Ranch Risk and Underwriting Readiness | Aridon Ag',
  description: 'Underwriting readiness for ranches: the risk records, financial evidence and practice history lenders and insurers ask for, organized before you apply. Free as part of Aridon Ag.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
