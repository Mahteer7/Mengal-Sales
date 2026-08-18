import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Detail | Mengal Sales',
  description: 'Detail page of Mengal Sales.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
