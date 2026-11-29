import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Meat Processing Software for Ranches | Aridon Ag',
  description: 'Meat processing operations for ranch direct sales: livestock booking, cut sheets, carcass tracking, freezer inventory, pickup and yield, from booking to box to customer. Free as part of Aridon Ag.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
