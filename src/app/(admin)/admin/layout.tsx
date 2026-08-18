import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin | Mengal Sales',
  description: 'Admin page of Mengal Sales.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
