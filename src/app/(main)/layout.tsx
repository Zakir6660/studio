
'use client';

import { SidebarProvider } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { Header } from '@/components/layout/header';
import { AppDataProvider, useAppData } from './_context/app-context';
import { Toaster } from '@/components/ui/toaster';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import { Loader2 } from 'lucide-react';

function ProtectedLayout({ children }: { children: React.ReactNode }) {
    const { authUser, isLoading } = useAppData();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && !authUser) {
            router.push('/login');
        }
    }, [isLoading, authUser, router]);

    if (isLoading || !authUser) {
        return (
            <div className="flex h-screen w-full items-center justify-center bg-background">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <SidebarProvider>
            <div className="flex min-h-screen">
                <SidebarNav />
                <main className="flex-1 md:pl-[var(--sidebar-width-icon)] lg:pl-[var(--sidebar-width)]">
                    <Header />
                    <div className="p-4 md:p-8">{children}</div>
                </main>
            </div>
            <Toaster />
        </SidebarProvider>
    );
}


export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppDataProvider>
      <ProtectedLayout>{children}</ProtectedLayout>
    </AppDataProvider>
  );
}
