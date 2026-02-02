
'use client';

import { useAppData } from "../_context/app-context";
import { PageHeader } from "@/components/page-header";
import { BrandKitManager } from "@/components/character-builder/brand-kit-manager";
import { Loader2, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from 'next/link';

export default function BrandKitsPage() {
    const { 
        isLoading, 
        brandKits, 
        setBrandKits, 
        activeProject, 
        setActiveBrandKitId,
        tierLimits, 
        userTier,
        authUser,
    } = useAppData();

    if (isLoading || !activeProject) {
        return <Loader2 className="animate-spin" />;
    }

    const pageDescription = authUser?.role === 'agency' 
        ? "Manage brand assets for your clients or create a simple product ad in seconds."
        : "Manage your brand assets or create a simple product ad in seconds.";

    return (
        <div>
            <PageHeader title="Assets & Quick Ads" description={pageDescription} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mt-8">
                <BrandKitManager 
                    brandKits={brandKits}
                    setBrandKits={setBrandKits}
                    activeBrandKitId={activeProject.activeBrandKitId}
                    setActiveBrandKitId={setActiveBrandKitId}
                    limit={tierLimits.brandKits}
                    userTier={userTier}
                />
                <Card>
                    <CardHeader>
                    <CardTitle>Quick Product Ad</CardTitle>
                    <CardDescription>
                        Don't have a brand kit? Use our simplified flow to generate a product ad in seconds.
                    </CardDescription>
                    </CardHeader>
                    <CardContent>
                    <p className="text-sm text-muted-foreground">
                        This tool lets you upload a product image and some details to create a simple ad, without needing a full brand kit. An AI presenter will be automatically added.
                    </p>
                    </CardContent>
                    <CardFooter>
                    <Link href="/brand-ad" className="w-full">
                        <Button className="w-full">
                        Go to Quick Ad Builder <ArrowRight className="ml-2" />
                        </Button>
                    </Link>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
