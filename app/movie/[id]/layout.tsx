export function generateStaticParams() {
  return [{ id: '0' }];
}

export default function MovieLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
