import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Track | Mengal Sales',
  description: 'Track page of Mengal Sales.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
