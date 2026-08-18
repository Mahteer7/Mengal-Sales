import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Account | Mengal Sales',
  description: 'Account page of Mengal Sales.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
