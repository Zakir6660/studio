
'use client';

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Clapperboard, Star } from "lucide-react";
import Image from "next/image";
import { useAppData } from "../_context/app-context";
import Link from 'next/link';

export default function VideoGenerationPage() {
    const { userTier } = useAppData();
    const outputVideo = PlaceHolderImages.find(img => img.id === 'creation-4');

    return (
        <div>
        <PageHeader
            title="Video Generation"
            description="Animate your creations. Produce short, engaging vertical videos for social media."
        />
        {userTier === 'free' ? (
            <Card className="mt-8 border-primary">
                <CardHeader>
                    <CardTitle>Unlock Video Generation with Pro</CardTitle>
                    <CardDescription>This advanced feature is available for Pro and Premium subscribers. Upgrade to bring your characters and images to life.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-64 w-full bg-muted rounded-lg flex items-center justify-center p-8">
                        <p className="text-muted-foreground text-center">
                            The Video Generation editor will appear here once you upgrade your plan.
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
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle>Video Settings</CardTitle>
                    <CardDescription>Define the script, actions, and source for your video.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                    <Label htmlFor="script">Text to Video Script</Label>
                    <Textarea id="script" placeholder="e.g., The character walks into the frame, smiles, and waves." rows={4} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="character-action">Character to Video Action</Label>
                        <Input id="character-action" placeholder="e.g., Walking, Posing, Talking" />
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="image-upload">Image to Video (Optional)</Label>
                    <Input id="image-upload" type="file" />
                    <p className="text-xs text-muted-foreground">Animate a static image.</p>
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="duration">Video Duration (seconds)</Label>
                    <Input id="duration" type="number" min="5" max="15" defaultValue="15" />
                    </div>
                </CardContent>
                <CardFooter>
                    <Button size="lg">
                    <Clapperboard className="mr-2 h-4 w-4" />
                    Generate Video
                    </Button>
                </CardFooter>
                </Card>
                <Card>
                <CardHeader>
                    <CardTitle>Output</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="aspect-video relative bg-muted rounded-lg flex items-center justify-center">
                    {outputVideo ? (
                        <Image
                        src={outputVideo.imageUrl}
                        alt="Generated Video Output"
                        fill
                        className="object-cover rounded-lg"
                        data-ai-hint={outputVideo.imageHint}
                        />
                    ) : (
                        <p className="text-muted-foreground">Video will appear here</p>
                    )}
                    </div>
                </CardContent>
                </Card>
            </div>
        )}
        </div>
    );
}
