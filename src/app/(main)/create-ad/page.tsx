
'use client';

import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Wand2, Construction, Star } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useFeatureFlags } from "@/hooks/use-feature-flags";
import { Badge } from "@/components/ui/badge";

const creationOptionIcons = {
    "quick-create-prompt": Wand2,
    "manual-builder": Construction,
};

const hrefMap = {
    "quick-create-prompt": "/prompt-ad",
    "manual-builder": "/character-builder",
}

export default function CreateAdPage() {
    const { getVisibleFeatures } = useFeatureFlags();
    const creationOptions = getVisibleFeatures(['quick-create-prompt', 'manual-builder']);

    return (
        <div>
            <PageHeader
                title="How would you like to create?"
                description="Choose a creation method that best fits your needs. You can always switch later."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:max-w-4xl lg:mx-auto">
                {creationOptions.map((option) => {
                    const Icon = creationOptionIcons[option.id as keyof typeof creationOptionIcons] || Wand2;
                    const href = hrefMap[option.id as keyof typeof hrefMap] || '/create-ad';

                    if (option.isLocked) {
                        return (
                             <Card key={option.id} className="h-full flex flex-col justify-between border-dashed bg-muted/50">
                                <CardHeader>
                                    <div className="flex justify-between items-center">
                                        <div className="bg-muted-foreground/10 text-muted-foreground p-3 rounded-lg">
                                            <Icon className="w-6 h-6" />
                                        </div>
                                         {option.badge && <Badge variant="secondary">{option.badge}</Badge>}
                                    </div>
                                    <CardTitle className="pt-4">{option.name}</CardTitle>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                    <CardDescription>{option.description}</CardDescription>
                                </CardContent>
                                <CardFooter>
                                    <Link href="/pricing" className="w-full">
                                        <Button className="w-full" variant="secondary">
                                            <Star className="mr-2" />
                                            Upgrade to Unlock
                                        </Button>
                                    </Link>
                                </CardFooter>
                            </Card>
                        )
                    }
                    return (
                        <Link href={href} key={option.id} className="block hover:no-underline">
                            <Card className="h-full flex flex-col hover:border-primary hover:shadow-lg transition-all group">
                                <CardHeader>
                                    <div className="flex justify-between items-center">
                                        <div className="bg-primary/10 text-primary p-3 rounded-lg">
                                            <Icon className="w-6 h-6" />
                                        </div>
                                        {option.badge && (
                                            <Badge className={cn(
                                                option.badge === "New" && "bg-blue-100 text-blue-800 border-blue-200",
                                                option.badge === "Beta" && "bg-purple-100 text-purple-800 border-purple-200",
                                            )}>{option.badge}</Badge>
                                        )}
                                    </div>
                                    <CardTitle className="pt-4">{option.name}</CardTitle>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                    <CardDescription>{option.description}</CardDescription>
                                </CardContent>
                            </Card>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
