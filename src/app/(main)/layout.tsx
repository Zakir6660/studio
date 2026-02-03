
'use client';

import { SidebarProvider } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { Header } from '@/components/layout/header';
import { AppDataProvider } from './_context/app-context';
import { Toaster } from '@/components/ui/toaster';
import React from 'react';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppDataProvider>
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
    </AppDataProvider>
  );
}
