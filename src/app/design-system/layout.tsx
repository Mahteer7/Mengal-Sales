import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Design System | Mengal Sales',
  description: 'Design System page of Mengal Sales.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
