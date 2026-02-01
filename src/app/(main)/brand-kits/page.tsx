
'use client';

import { useAppData } from "../_context/app-context";
import { PageHeader } from "@/components/page-header";
import { BrandKitManager } from "@/components/character-builder/brand-kit-manager";
import { Loader2 } from "lucide-react";

export default function BrandKitsPage() {
    const { 
        isLoading, 
        brandKits, 
        setBrandKits, 
        activeProject, 
        updateProjectState,
        setActiveBrandKitId,
        tierLimits, 
        userTier 
    } = useAppData();

    if (isLoading || !activeProject) {
        return <Loader2 className="animate-spin" />;
    }

    return (
        <div>
            <PageHeader title="Brand Kits" description="Manage your brand assets to ensure every creation is on-brand." />
            <BrandKitManager 
                brandKits={brandKits}
                setBrandKits={setBrandKits}
                activeBrandKitId={activeProject.activeBrandKitId}
                setActiveBrandKitId={setActiveBrandKitId}
                limit={tierLimits.brandKits}
                userTier={userTier}
            />
        </div>
    );
}
