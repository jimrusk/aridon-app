import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free Ranch Operation Snapshot | Aridon Ag',
  description: 'The free two-minute Aridon Operation Snapshot: eight questions, three concrete findings with evidence, confidence and the next decisions for your ranch. No credit card.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
