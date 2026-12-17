import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Panel — Portfolio CMS',
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
