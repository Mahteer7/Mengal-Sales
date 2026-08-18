import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Customers | Mengal Sales',
  description: 'Customers page of Mengal Sales.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
