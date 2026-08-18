import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Register | Mengal Sales',
  description: 'Register page of Mengal Sales.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
