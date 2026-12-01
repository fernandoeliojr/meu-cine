'use client';
import { useState, useEffect } from 'react';
import { getCurrentUser } from '../lib/auth';

export default function AuthWrapper({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<{ id: string; email: string; name: string } | null | undefined>(undefined);

  useEffect(() => {
    getCurrentUser().then(setUser);
  }, []);

  if (user === undefined) return <div className="min-h-screen flex items-center justify-center">Carregando...</div>;
  if (!user) return <div className="min-h-screen flex items-center justify-center p-4 text-center">Por favor, faça login para continuar.</div>;

  return <>{children}</>;
}
