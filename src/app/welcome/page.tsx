'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Building, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { LogoIcon } from '@/components/ui/logo-icon';
import Link from 'next/link';

type AuthUser = {
  name: string;
  email: string;
  role: 'creator' | 'agency' | null;
  hasCompletedOnboarding: boolean;
};

export default function WelcomePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [selectedRole, setSelectedRole] = useState<'creator' | 'agency' | null>(null);

  useEffect(() => {
    const currentUserJSON = localStorage.getItem('virtubrand_currentUser');
    if (currentUserJSON) {
        const user: AuthUser = JSON.parse(currentUserJSON);
        if (user.hasCompletedOnboarding) {
            router.replace('/analytics');
        } else {
            setLoading(false);
        }
    } else {
        // No user found, redirect to login
        router.replace('/login');
    }
  }, [router]);

  const handleRoleSelect = (role: 'creator' | 'agency') => {
    setSelectedRole(role);
    setLoading(true);

    setTimeout(() => {
        try {
            const usersJSON = localStorage.getItem('virtubrand_users');
            const currentUserJSON = localStorage.getItem('virtubrand_currentUser');

            if (!usersJSON || !currentUserJSON) throw new Error("User data not found");
            
            let users = JSON.parse(usersJSON);
            let currentUser: AuthUser = JSON.parse(currentUserJSON);
            
            // Update current user session
            currentUser.role = role;
            currentUser.hasCompletedOnboarding = true;
            localStorage.setItem('virtubrand_currentUser', JSON.stringify(currentUser));

            // Update user in the main users list
            const userIndex = users.findIndex((u: any) => u.email === currentUser.email);
            if (userIndex !== -1) {
                users[userIndex].role = role;
                users[userIndex].hasCompletedOnboarding = true;
                localStorage.setItem('virtubrand_users', JSON.stringify(users));
            }
            
            router.replace('/analytics');
        } catch (error) {
            console.error("Failed to set role:", error);
            // In a real app, you'd show a toast here.
            router.replace('/login');
        }
    }, 500); // Simulate network request
  };

  if (loading && !selectedRole) {
    return (
        <div className="flex h-screen w-full items-center justify-center bg-background">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-muted p-4">
      <div className="w-full max-w-2xl space-y-6 text-center">
        <Link href="/landing">
          <LogoIcon className="mx-auto h-12 w-12 text-primary" />
        </Link>
        <h1 className="text-3xl font-bold font-headline mt-2">Welcome to Influencer Automation Studio!</h1>
        <p className="text-lg text-muted-foreground">To get started, tell us a bit about yourself. This will help us tailor your experience.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <Card 
                className={cn(
                    "text-center cursor-pointer hover:shadow-lg hover:border-primary transition-all",
                    selectedRole === 'creator' && "ring-2 ring-primary border-primary"
                )}
                onClick={() => handleRoleSelect('creator')}
            >
                <CardHeader>
                    <User className="mx-auto h-10 w-10 text-primary" />
                    <CardTitle className="mt-4">I'm a Creator</CardTitle>
                    <CardDescription>I'm a solo user, freelancer, or shop owner creating content for my own brand.</CardDescription>
                </CardHeader>
            </Card>
            <Card 
                 className={cn(
                    "text-center cursor-pointer hover:shadow-lg hover:border-primary transition-all",
                    selectedRole === 'agency' && "ring-2 ring-primary border-primary"
                )}
                onClick={() => handleRoleSelect('agency')}
            >
                <CardHeader>
                    <Building className="mx-auto h-10 w-10 text-primary" />
                    <CardTitle className="mt-4">I'm an Agency</CardTitle>
                    <CardDescription>I'm managing multiple brands or clients and need robust collaboration tools.</CardDescription>
                </CardHeader>
            </Card>
        </div>

        {loading && selectedRole && (
            <div className="flex items-center justify-center gap-2 text-muted-foreground pt-4">
                <Loader2 className="animate-spin" />
                <p>Personalizing your workspace...</p>
            </div>
        )}
      </div>
    </div>
  );
}
