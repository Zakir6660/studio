
'use client';

import { PageHeader } from "@/components/page-header";
import { QuickAdForm } from "@/components/quick-ad/quick-ad-form";
import { useAppData } from '../_context/app-context';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

export default function BrandAdPage() {
  const { userTier } = useAppData();

  return (
    <div>
      <PageHeader
        title="Quick Product Ad"
        description="Generate a simple ad for your product with an AI presenter using a guided flow."
      />
      {userTier === 'free' ? (
        <Card className="mt-8 border-primary">
            <CardHeader>
                <CardTitle>Unlock Quick Product Ads with Pro</CardTitle>
                <CardDescription>This powerful AI feature is available for Pro and Premium subscribers. Upgrade to auto-generate ads in seconds.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-64 w-full bg-muted rounded-lg flex items-center justify-center p-8">
                    <p className="text-muted-foreground text-center">
                        The Quick Product Ad builder will appear here once you upgrade your plan.
                    </p>
                </div>
            </CardContent>
            <CardFooter>
                <Link href="/pricing">
                    <Button>
                        <Star className="mr-2" />
                        Upgrade to Pro
                    </Button>
                </Link>
            </CardFooter>
        </Card>
      ) : (
        <QuickAdForm />
      )}
    </div>
  );
}
