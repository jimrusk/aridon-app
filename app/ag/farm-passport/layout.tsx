import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Farm Passport: Field Records and 45Z Evidence | Aridon Ag',
  description: 'Farm Passport turns ranch field records into evidence packages buyers and verifiers accept: 45Z, ISCC and CARB readiness, water risk and an owner-controlled evidence vault. Record once, reuse the proof. Free as part of Aridon Ag.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
