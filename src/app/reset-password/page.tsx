
'use client';

import { Suspense, useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ArrowLeft } from 'lucide-react';
import { LogoIcon } from '@/components/ui/logo-icon';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

const resetPasswordSchema = z.object({
  password: z.string().min(8, 'Password must be at least 8 characters.'),
  confirmPassword: z.string().min(8, 'Password must be at least 8 characters.'),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"],
});

type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;

const PasswordStrengthIndicator = ({ password }: { password?: string }) => {
  const getStrength = () => {
    if (!password) return { score: 0, label: '', color: '' };
    let score = 0;
    if (password.length >= 8) score++;
    if (/\d/.test(password)) score++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;
    
    switch (score) {
      case 0:
      case 1:
        return { score, label: 'Weak', color: 'bg-destructive' };
      case 2:
        return { score, label: 'Medium', color: 'bg-yellow-500' };
      case 3:
      case 4:
        return { score, label: 'Strong', color: 'bg-green-500' };
      default:
        return { score: 0, label: '', color: '' };
    }
  };

  const { score, label, color } = getStrength();
  
  if (!password) return null;

  return (
    <div className="space-y-1 pt-1">
      <Progress value={(score / 4) * 100} className={cn('h-1.5', color)} />
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
    </div>
  );
};

// Mock function to handle the reset
const mockResetPassword = (token: string, newPassword: string): { success: boolean; error?: string } => {
    const tokenDataJSON = localStorage.getItem('virtubrand_reset_token');
    if (!tokenDataJSON) return { success: false, error: 'Invalid or expired reset token.' };

    const tokenData = JSON.parse(tokenDataJSON);
    if (tokenData.token !== token || Date.now() > tokenData.expiry) {
        localStorage.removeItem('virtubrand_reset_token');
        return { success: false, error: 'Invalid or expired reset token.' };
    }

    const usersJSON = localStorage.getItem('virtubrand_users');
    let users = usersJSON ? JSON.parse(usersJSON) : [];
    const userIndex = users.findIndex((u: any) => u.email === tokenData.email);

    if (userIndex === -1) {
        localStorage.removeItem('virtubrand_reset_token');
        return { success: false, error: 'User not found.' };
    }
    
    if (users[userIndex].password === newPassword) {
        return { success: false, error: 'Your new password cannot be the same as your old one.' };
    }
    
    users[userIndex].password = newPassword;
    localStorage.setItem('virtubrand_users', JSON.stringify(users));
    localStorage.removeItem('virtubrand_reset_token');

    return { success: true };
};

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const token = searchParams.get('token');

  useEffect(() => {
    if (!token) {
        setError('No reset token provided. Please request a new link.');
        return;
    }
    const tokenDataJSON = localStorage.getItem('virtubrand_reset_token');
    if (!tokenDataJSON) {
        setError('Invalid or expired reset token. Please request a new link.');
        return;
    }
    const tokenData = JSON.parse(tokenDataJSON);
    if (tokenData.token !== token || Date.now() > tokenData.expiry) {
        setError('Invalid or expired reset token. Please request a new link.');
    }
  }, [token]);

  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  });

  const password = form.watch("password");

  const onSubmit = (values: ResetPasswordFormValues) => {
    if (!token) return;
    setIsPending(true);
    setTimeout(() => {
        const result = mockResetPassword(token, values.password);
        if (result.success) {
            toast({ title: 'Password Reset Successful', description: 'You can now log in with your new password.' });
            router.push('/login');
        } else {
            toast({ variant: 'destructive', title: 'Reset Failed', description: result.error });
            setError(result.error || 'An unknown error occurred.');
            setIsPending(false);
        }
    }, 500);
  };

  return (
    <Card>
      {error ? (
        <>
            <CardHeader>
                <CardTitle>Reset Failed</CardTitle>
            </CardHeader>
            <CardContent>
                <Alert variant="destructive">
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            </CardContent>
            <CardFooter>
                 <Button variant="link" asChild className="w-full">
                  <Link href="/forgot-password">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Request a new link
                  </Link>
                </Button>
            </CardFooter>
        </>
      ) : (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
                <CardTitle>Reset Your Password</CardTitle>
                <CardDescription>Enter a new secure password for your account.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                    <FormItem>
                      <FormLabel>New Password</FormLabel>
                      <FormControl>
                          <Input type="password" placeholder="••••••••" {...field} />
                      </FormControl>
                      <PasswordStrengthIndicator password={password} />
                      <FormMessage />
                    </FormItem>
                )}
                />
                 <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                    <FormItem>
                      <FormLabel>Confirm New Password</FormLabel>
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
                Reset Password
                </Button>
            </CardFooter>
            </form>
        </Form>
      )}
    </Card>
  )
}


export default function ResetPasswordPage() {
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
        <Suspense fallback={<Card><CardContent className="flex items-center justify-center h-48"><Loader2 className="animate-spin" /></CardContent></Card>}>
            <ResetPasswordForm />
        </Suspense>
      </div>
    </div>
  );
}
