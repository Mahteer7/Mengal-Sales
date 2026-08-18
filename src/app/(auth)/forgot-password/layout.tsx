import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Forgot Password | Mengal Sales',
  description: 'Forgot Password page of Mengal Sales.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
