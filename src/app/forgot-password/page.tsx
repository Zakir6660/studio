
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
import { Loader2, ArrowLeft } from 'lucide-react';
import { LogoIcon } from '@/components/ui/logo-icon';

const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email.'),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

// Mock function to handle the request
const mockRequestReset = (email: string): { success: boolean } => {
    // In a real app, this would trigger a backend process.
    // For this mock, we'll just check if the user exists and store a token.
    const usersJSON = localStorage.getItem('virtubrand_users');
    const users = usersJSON ? JSON.parse(usersJSON) : [];
    const userExists = users.some((u: any) => u.email === email);
    
    if (userExists) {
        // Generate a mock token and expiry
        const token = `reset-token-${Date.now()}`;
        const expiry = Date.now() + 15 * 60 * 1000; // 15 minutes
        localStorage.setItem('virtubrand_reset_token', JSON.stringify({ email, token, expiry }));
    }
    
    // Always return success to prevent email enumeration
    return { success: true };
};


export default function ForgotPasswordPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isPending, setIsPending] = useState(false);

  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = (values: ForgotPasswordFormValues) => {
    setIsPending(true);
    // Simulate API call
    setTimeout(() => {
        mockRequestReset(values.email);
        setIsPending(false);
        toast({ 
            title: 'Request Sent', 
            description: 'If an account with that email exists, a password reset link has been sent.' 
        });
        // In a real app, we would NOT redirect here automatically. The user would get an email.
        // For demo purposes, we can read the token and redirect.
        const tokenDataJSON = localStorage.getItem('virtubrand_reset_token');
        if (tokenDataJSON) {
            const tokenData = JSON.parse(tokenDataJSON);
            if (tokenData.email === values.email) {
                router.push(`/reset-password?token=${tokenData.token}`);
            }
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
                <CardTitle>Forgot Password</CardTitle>
                <CardDescription>Enter your email and we'll send you instructions to reset your password.</CardDescription>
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
              </CardContent>
              <CardFooter className="flex-col gap-4">
                <Button type="submit" className="w-full" disabled={isPending}>
                  {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Send Reset Instructions
                </Button>
                <Button variant="link" asChild>
                  <Link href="/login" className="text-sm text-muted-foreground">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Login
                  </Link>
                </Button>
              </CardFooter>
            </form>
          </Form>
        </Card>
      </div>
    </div>
  );
}
