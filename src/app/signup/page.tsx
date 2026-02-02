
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

// NOTE: This is a mock auth implementation. No real auth provider is used.
const signupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Please enter a valid email.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
});

type SignupFormValues = z.infer<typeof signupSchema>;

// Mock signup function - in a real app, this would be in a context/provider
const mockSignup = (data: SignupFormValues): { success: boolean; error?: string } => {
    const usersJSON = typeof window !== 'undefined' ? localStorage.getItem('virtubrand_users') : null;
    const users = usersJSON ? JSON.parse(usersJSON) : [];
    
    if (users.some((u: any) => u.email === data.email)) {
        return { success: false, error: 'An account with this email already exists.' };
    }

    const newUser = { 
        name: data.name, 
        email: data.email, 
        password: data.password, // In a real app, this would be hashed
        tier: 'free',
        role: null,
        hasCompletedOnboarding: false,
        isBeta: false,
    };
    users.push(newUser);
    localStorage.setItem('virtubrand_users', JSON.stringify(users));
    localStorage.setItem('virtubrand_currentUser', JSON.stringify({ 
        name: newUser.name, 
        email: newUser.email,
        role: newUser.role,
        hasCompletedOnboarding: newUser.hasCompletedOnboarding,
        isBeta: newUser.isBeta,
    }));
    
    // Also set the user tier in its own item, mimicking what AppDataProvider does
    localStorage.setItem('virtubrand_userTier', 'free');

    return { success: true };
}

export default function SignupPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isPending, setIsPending] = useState(false);

  const form = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: '', email: '', password: '' },
  });

  const onSubmit = (values: SignupFormValues) => {
    setIsPending(true);
    // Simulate API call
    setTimeout(() => {
        const result = mockSignup(values);
        if (result.success) {
            toast({ title: 'Account Created', description: "Welcome to IAS! Let's get you set up." });
            router.push('/welcome');
            router.refresh();
        } else {
            toast({ variant: 'destructive', title: 'Sign Up Failed', description: result.error });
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
                <CardTitle>Create an Account</CardTitle>
                <CardDescription>Join IAS and start creating today.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your Name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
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
                      <FormLabel>Password</FormLabel>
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
                  Create Account
                </Button>
                <p className="text-sm text-muted-foreground">
                  Already have an account?{' '}
                  <Link href="/login" className="font-semibold text-primary hover:underline">
                    Log In
                  </Link>
                </p>
                <p className="text-xs text-muted-foreground text-center pt-2">
                    By signing up, you agree to our terms.
                 </p>
              </CardFooter>
            </form>
          </Form>
        </Card>
      </div>
    </div>
  );
}
