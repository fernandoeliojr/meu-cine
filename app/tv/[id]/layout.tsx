export function generateStaticParams() {
  return [{ id: '0' }];
}

export default function TvLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
