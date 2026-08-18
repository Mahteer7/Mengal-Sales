import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Products | Mengal Sales',
  description: 'Products page of Mengal Sales.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
