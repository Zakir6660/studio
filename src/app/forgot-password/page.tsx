
'use client';

import { useState, useEffect } from 'react';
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
import { Loader2, ArrowLeft, ShieldAlert } from 'lucide-react';
import { LogoIcon } from '@/components/ui/logo-icon';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email.'),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

const MAX_ATTEMPTS = 3;
const LOCKOUT_PERIOD_MINUTES = 5;

// Mock function to handle the request
const mockRequestReset = (email: string): { success: boolean } => {
    const usersJSON = localStorage.getItem('virtubrand_users');
    const users = usersJSON ? JSON.parse(usersJSON) : [];
    const userExists = users.some((u: any) => u.email === email);
    
    if (userExists) {
        const token = `reset-token-${Date.now()}`;
        const expiry = Date.now() + 15 * 60 * 1000; // 15 minutes
        localStorage.setItem('virtubrand_reset_token', JSON.stringify({ email, token, expiry }));
    }
    
    return { success: true };
};


export default function ForgotPasswordPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isPending, setIsPending] = useState(false);
  const [disabledUntil, setDisabledUntil] = useState<number | null>(null);

  useEffect(() => {
    const checkRateLimit = () => {
      const resetAttemptJSON = localStorage.getItem('virtubrand_reset_attempt');
      if (resetAttemptJSON) {
        const { timestamp, attempts } = JSON.parse(resetAttemptJSON);
        if (attempts >= MAX_ATTEMPTS && Date.now() - timestamp < LOCKOUT_PERIOD_MINUTES * 60 * 1000) {
          setDisabledUntil(timestamp + LOCKOUT_PERIOD_MINUTES * 60 * 1000);
        }
      }
    };
    checkRateLimit();
    // Check every few seconds in case another tab sets the limit
    const interval = setInterval(checkRateLimit, 5000); 
    return () => clearInterval(interval);
  }, []);

  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = (values: ForgotPasswordFormValues) => {
    const now = Date.now();
    const resetAttemptJSON = localStorage.getItem('virtubrand_reset_attempt');
    let attempts = 1;
    let firstAttemptTimestamp = now;

    if (resetAttemptJSON) {
      const lastAttempt = JSON.parse(resetAttemptJSON);
      if (now - lastAttempt.timestamp < LOCKOUT_PERIOD_MINUTES * 60 * 1000) {
        attempts = lastAttempt.attempts + 1;
        firstAttemptTimestamp = lastAttempt.timestamp;
      }
    }

    if (attempts > MAX_ATTEMPTS) {
        const newDisabledUntil = firstAttemptTimestamp + LOCKOUT_PERIOD_MINUTES * 60 * 1000;
        setDisabledUntil(newDisabledUntil);
        toast({ variant: 'destructive', title: 'Too many requests', description: 'Please wait a few minutes before trying again.' });
        return;
    }
    
    localStorage.setItem('virtubrand_reset_attempt', JSON.stringify({ timestamp: firstAttemptTimestamp, attempts }));

    setIsPending(true);
    setTimeout(() => {
        mockRequestReset(values.email);
        setIsPending(false);
        toast({ 
            title: 'Request Sent', 
            description: 'If an account with that email exists, a password reset link has been sent.' 
        });
        const tokenDataJSON = localStorage.getItem('virtubrand_reset_token');
        if (tokenDataJSON) {
            const tokenData = JSON.parse(tokenDataJSON);
            if (tokenData.email === values.email) {
                router.push(`/reset-password?token=${tokenData.token}`);
            }
        }
    }, 500);
  };
  
  const timeLeft = disabledUntil ? Math.ceil((disabledUntil - Date.now()) / 1000 / 60) : 0;
  const isLocked = disabledUntil !== null && timeLeft > 0;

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
                 {isLocked && (
                    <Alert variant="destructive">
                      <ShieldAlert className="h-4 w-4" />
                      <AlertTitle>Rate Limit Exceeded</AlertTitle>
                      <AlertDescription>
                        For your security, this action has been temporarily blocked. Please try again in {timeLeft} minute(s).
                      </AlertDescription>
                    </Alert>
                  )}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="name@example.com" {...field} disabled={isLocked} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter className="flex-col gap-4">
                <Button type="submit" className="w-full" disabled={isPending || isLocked}>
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
