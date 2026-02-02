
'use client';

import { PageHeader } from "@/components/page-header";
import { BrandAdForm } from "./brand-ad-form";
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
        title="Brand Ad Creator"
        description="Auto-generate a 15-second brand ad. Upload your product, write a script, and let your AI influencer do the rest."
      />
      {userTier === 'free' ? (
        <Card className="mt-8 border-primary">
            <CardHeader>
                <CardTitle>Unlock the Brand Ad Creator with Pro</CardTitle>
                <CardDescription>This powerful AI feature is available for Pro and Premium subscribers. Upgrade to auto-generate ads in seconds.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-64 w-full bg-muted rounded-lg flex items-center justify-center p-8">
                    <p className="text-muted-foreground text-center">
                        The Brand Ad Creator will appear here once you upgrade your plan.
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
        <BrandAdForm />
      )}
    </div>
  );
}
