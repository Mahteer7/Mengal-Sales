import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Addresses | Mengal Sales',
  description: 'Addresses page of Mengal Sales.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
