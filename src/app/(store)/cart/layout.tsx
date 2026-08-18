import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cart | Mengal Sales',
  description: 'Cart page of Mengal Sales.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
