
'use client';

import { PageHeader } from "@/components/page-header";
import { PromptAdForm } from "./prompt-ad-form";
import { useAppData } from '../_context/app-context';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

export default function PromptAdPage() {
  const { userTier } = useAppData();

  if (userTier === 'free') {
    return (
        <div>
            <PageHeader
                title="One-Prompt Video Builder"
                description="This powerful AI feature is available for Pro and Premium subscribers. Upgrade to auto-generate video structures in seconds."
            />
            <Card className="mt-8 border-primary">
                <CardHeader>
                    <CardTitle>Unlock One-Prompt Video Builder with Pro</CardTitle>
                    <CardDescription>Upgrade to describe your ad in a single prompt and let our AI generate a complete, editable video structure for you.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-64 w-full bg-muted rounded-lg flex items-center justify-center p-8">
                        <p className="text-muted-foreground text-center">
                            The One-Prompt Video builder will appear here once you upgrade your plan.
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
        </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="One-Prompt Video Builder"
        description="Describe your ad in a single prompt. We'll generate an editable video structure with sections, timings, and settings for you to customize."
      />
      <PromptAdForm />
    </div>
  );
}
