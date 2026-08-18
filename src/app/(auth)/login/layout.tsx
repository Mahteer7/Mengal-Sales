import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Login | Mengal Sales',
  description: 'Login page of Mengal Sales.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
