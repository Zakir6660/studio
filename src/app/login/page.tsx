'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { LogoIcon } from '@/components/ui/logo-icon';


// This acts as our secure, client-side configuration for this demo.
const ADMIN_USERS = [
    {
        name: 'Admin User',
        email: 'admin@virtubrand.com',
        password: 'password', // Default secure password
    },
    {
        name: 'Zakira',
        email: 'zakiraaaa88@gmail.com',
        password: 'ALi9045@@??',
    }
];
const ADMIN_EMAILS = ADMIN_USERS.map(u => u.email);


// NOTE: This is a mock auth implementation. No real auth provider is used.
const loginSchema = z.object({
  email: z.string().email('Please enter a valid email.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

type User = {
    name: string;
    email: string;
    tier: 'free' | 'pro' | 'premium';
    role: 'creator' | 'agency' | null;
    hasCompletedOnboarding: boolean;
    isAdmin?: boolean;
    isBeta?: boolean;
};

const ensureAdminUsersExist = () => {
    const usersJSON = typeof window !== 'undefined' ? localStorage.getItem('virtubrand_users') : null;
    let users = usersJSON ? JSON.parse(usersJSON) : [];
    
    ADMIN_USERS.forEach((adminUser) => {
        const userIndex = users.findIndex((u: any) => u.email === adminUser.email);

        if (userIndex === -1) {
            users.push({
                ...adminUser,
                tier: 'premium',
                role: 'agency',
                hasCompletedOnboarding: true,
                isAdmin: true,
            });
        } else {
            // If user exists, update password to match ADMIN_USERS config
            users[userIndex].password = adminUser.password;
        }
    });

    localStorage.setItem('virtubrand_users', JSON.stringify(users));
    return users;
}

const ensureBetaUserExists = () => {
    const usersJSON = typeof window !== 'undefined' ? localStorage.getItem('virtubrand_users') : null;
    let users = usersJSON ? JSON.parse(usersJSON) : [];
    const betaEmail = 'beta@virtubrand.com';
    const betaExists = users.some((u: any) => u.email === betaEmail);

    if (!betaExists) {
        users.push({
            name: 'Beta Tester',
            email: betaEmail,
            password: 'password', // Default secure password
            tier: 'free',
            role: 'creator',
            hasCompletedOnboarding: true,
            isBeta: true,
        });
        localStorage.setItem('virtubrand_users', JSON.stringify(users));
    }
    return users;
};


// Mock login function
const mockLogin = (data: LoginFormValues): { success: boolean; error?: string; user?: User } => {
    ensureAdminUsersExist();
    const users = ensureBetaUserExists();
    const user = users.find((u: any) => u.email === data.email);

    if (!user || user.password !== data.password) {
        return { success: false, error: 'Invalid email or password.' };
    }
    
    const isAdmin = ADMIN_EMAILS.includes(user.email);
    const isBeta = !!user.isBeta;

    localStorage.setItem('virtubrand_currentUser', JSON.stringify({ 
        name: user.name, 
        email: user.email,
        role: user.role,
        hasCompletedOnboarding: user.hasCompletedOnboarding,
        isAdmin,
        isBeta,
    }));
    localStorage.setItem('virtubrand_userTier', user.tier || 'free');
    return { success: true, user: { ...user, isAdmin, isBeta } };
}


export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isPending, setIsPending] = useState(false);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = (values: LoginFormValues) => {
    setIsPending(true);
    // Simulate API call
    setTimeout(() => {
        const result = mockLogin(values);
        if (result.success && result.user) {
            toast({ title: 'Login Successful', description: 'Welcome back!' });
            if (result.user.isAdmin) {
                router.push('/admin');
            } else if (!result.user.hasCompletedOnboarding) {
                router.push('/welcome');
            } else {
                router.push('/analytics');
            }
            router.refresh(); // This is important to re-trigger layout auth checks
        } else {
            toast({ variant: 'destructive', title: 'Login Failed', description: result.error });
            setIsPending(false);
        }
    }, 500);
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-muted p-4">
      <div className="w-full max-w-md space-y-4">
        <div className="text-center">
            <Link href="/landing">
              <LogoIcon className="mx-auto h-12 w-12 text-primary" />
            </Link>
            <h1 className="text-3xl font-bold font-headline mt-2">Influencer Automation Studio</h1>
            <p className="text-muted-foreground">(IAS)</p>
        </div>
        <Card>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardHeader>
                <CardTitle>Welcome Back!</CardTitle>
                <CardDescription>Sign in to continue to your dashboard.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="name@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex items-center justify-between">
                        <FormLabel>Password</FormLabel>
                        <Link href="/forgot-password" className="text-sm font-medium text-primary hover:underline">
                          Forgot password?
                        </Link>
                      </div>
                      <FormControl>
                        <Input type="password" placeholder="••••••••" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter className="flex-col gap-4">
                <Button type="submit" className="w-full" disabled={isPending}>
                  {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Log In
                </Button>
                <p className="text-sm text-muted-foreground">
                  Don&apos;t have an account?{' '}
                  <Link href="/signup" className="font-semibold text-primary hover:underline">
                    Sign Up
                  </Link>
                </p>
              </CardFooter>
            </form>
          </Form>
        </Card>
      </div>
    </div>
  );
}
