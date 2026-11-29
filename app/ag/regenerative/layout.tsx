import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Regenerative Ranching and Ranch Finance | Aridon Ag',
  description: 'Regenerative agriculture planning tied to ranch finance: transition economics, grazing records and the numbers a regenerative ranch needs before it borrows or spends. Free as part of Aridon Ag.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
