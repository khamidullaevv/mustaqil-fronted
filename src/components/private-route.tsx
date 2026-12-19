'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import type { ReactNode } from 'react';

interface PrivateRouteProps {
  children: ReactNode;
  locale: string;
}

export function PrivateRoute({ children, locale }: PrivateRouteProps) {
const { isAuthenticated, isLoading } = useAuth();
const router = useRouter();

useEffect(() => {
  if (!isAuthenticated) {
    router.push(`/${locale}/login`);
  }
}, [isAuthenticated, router, locale]);

  if (isLoading) return null;
return <>{children}</>;
}