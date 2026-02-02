'use client';

import { useAppData } from "../_context/app-context";
import { PageHeader } from "@/components/page-header";
import { BrandKitManager } from "@/components/character-builder/brand-kit-manager";
import { Loader2, Star } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { Separator } from "@/components/ui/separator";
import { QuickAdForm } from "@/components/quick-ad/quick-ad-form";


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
            <div className="space-y-12 mt-8">
                <div>
                    <h2 className="text-2xl font-semibold tracking-tight mb-4">Manage Brand Kits</h2>
                    <BrandKitManager 
                        brandKits={brandKits}
                        setBrandKits={setBrandKits}
                        activeBrandKitId={activeProject.activeBrandKitId}
                        setActiveBrandKitId={setActiveBrandKitId}
                        limit={tierLimits.brandKits}
                        userTier={userTier}
                    />
                </div>

                <Separator />
                
                <div>
                     <h2 className="text-2xl font-semibold tracking-tight mb-2">Quick Product Ad</h2>
                    <p className="text-muted-foreground mb-6">
                        This tool lets you upload a product image and some details to create a simple ad, without needing a full brand kit. An AI presenter will be automatically added.
                    </p>
                    {userTier === 'free' ? (
                         <Card className="border-primary">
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
            </div>
        </div>
    );
}
