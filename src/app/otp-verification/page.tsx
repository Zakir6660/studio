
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
import { Loader2, ArrowLeft, ShieldAlert } from 'lucide-react';
import { LogoIcon } from '@/components/ui/logo-icon';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const otpSchema = z.object({
  otp: z.string().min(6, 'Your one-time password must be 6 characters.').max(6),
});

type OtpFormValues = z.infer<typeof otpSchema>;

// Mock function to verify OTP
const mockVerifyOtp = (email: string, otp: string): { success: boolean; error?: string } => {
    const otpDataJSON = localStorage.getItem('virtubrand_otp_data');
    if (!otpDataJSON) return { success: false, error: 'OTP has expired. Please request a new one.' };

    const otpData = JSON.parse(otpDataJSON);
    if (otpData.email !== email || Date.now() > otpData.expiry) {
        localStorage.removeItem('virtubrand_otp_data');
        return { success: false, error: 'OTP has expired. Please request a new one.' };
    }

    if (otpData.otp !== otp) {
        return { success: false, error: 'Invalid OTP. Please try again.' };
    }

    return { success: true };
};

function OtpVerificationForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { toast } = useToast();
    const [isPending, setIsPending] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const email = searchParams.get('email');
    const [resendTimer, setResendTimer] = useState(0);

    useEffect(() => {
        if (!email) {
            router.replace('/forgot-password');
        }
    }, [email, router]);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (resendTimer > 0) {
            interval = setInterval(() => {
                setResendTimer(prev => prev - 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [resendTimer]);

    const form = useForm<OtpFormValues>({
        resolver: zodResolver(otpSchema),
        defaultValues: { otp: '' },
    });

    const onSubmit = (values: OtpFormValues) => {
        if (!email) return;
        setIsPending(true);
        setError(null);
        setTimeout(() => {
            const result = mockVerifyOtp(email, values.otp);
            if (result.success) {
                // Generate password reset token
                const token = `reset-token-${Date.now()}`;
                const expiry = Date.now() + 15 * 60 * 1000; // 15 minutes
                localStorage.setItem('virtubrand_reset_token', JSON.stringify({ email, token, expiry }));
                localStorage.removeItem('virtubrand_otp_data');

                toast({ title: 'OTP Verified', description: 'You can now reset your password.' });
                router.push(`/reset-password?token=${token}`);
            } else {
                toast({ variant: 'destructive', title: 'Verification Failed', description: result.error });
                setError(result.error || 'An unknown error occurred.');
                setIsPending(false);
            }
        }, 500);
    };

    const handleResendOtp = () => {
        if (!email) return;
        // This mock logic should align with the one in forgot-password page
        const usersJSON = localStorage.getItem('virtubrand_users');
        const users = usersJSON ? JSON.parse(usersJSON) : [];
        if (users.some((u: any) => u.email === email)) {
            const otp = Math.floor(100000 + Math.random() * 900000).toString();
            const expiry = Date.now() + 2 * 60 * 1000; // 2 minutes
            localStorage.setItem('virtubrand_otp_data', JSON.stringify({ email, otp, expiry }));
        }
        toast({ title: 'New OTP Sent', description: 'If an account exists, a new OTP has been sent.' });
        setResendTimer(60); // 60-second cooldown
    };

    if (!email) {
        return <Card><CardContent className="flex items-center justify-center h-48"><Loader2 className="animate-spin" /></CardContent></Card>;
    }

    return (
        <Card>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <CardHeader>
                        <CardTitle>Enter Verification Code</CardTitle>
                        <CardDescription>A 6-digit code was sent to {email}. Please enter it below.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {error && (
                            <Alert variant="destructive">
                                <ShieldAlert className="h-4 w-4" />
                                <AlertTitle>Error</AlertTitle>
                                <AlertDescription>{error}</AlertDescription>
                            </Alert>
                        )}
                        <FormField
                            control={form.control}
                            name="otp"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>One-Time Password</FormLabel>
                                    <FormControl>
                                        <Input placeholder="123456" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </CardContent>
                    <CardFooter className="flex-col gap-4">
                        <Button type="submit" className="w-full" disabled={isPending}>
                            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Verify & Proceed
                        </Button>
                        <div className="flex justify-between w-full items-center">
                            <Button variant="link" size="sm" asChild className="text-sm text-muted-foreground">
                                <Link href="/login">
                                    <ArrowLeft className="mr-2 h-4 w-4" />
                                    Back to Login
                                </Link>
                            </Button>
                            <Button variant="link" size="sm" onClick={handleResendOtp} disabled={resendTimer > 0}>
                                {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
                            </Button>
                        </div>
                    </CardFooter>
                </form>
            </Form>
        </Card>
    );
}

export default function OtpVerificationPage() {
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
            <OtpVerificationForm />
        </Suspense>
      </div>
    </div>
  );
}
