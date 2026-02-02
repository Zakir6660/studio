
'use client';

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Swords, Star } from "lucide-react";
import Image from "next/image";
import { useAppData } from "../_context/app-context";
import Link from 'next/link';

export default function FaceSwapPage() {
  const { userTier } = useAppData();
  const beforeImage = PlaceHolderImages.find(img => img.id === 'face-swap-before');
  const afterImage = PlaceHolderImages.find(img => img.id === 'face-swap-after');

  return (
    <div>
      <PageHeader
        title="Face Swap"
        description="Seamlessly swap faces on images and videos. Note: Use of celebrity or political figures is strictly prohibited."
      />
      {userTier === 'free' ? (
        <Card className="mt-8 border-primary">
            <CardHeader>
                <CardTitle>Unlock Face Swap with Pro</CardTitle>
                <CardDescription>This advanced feature is available for Pro and Premium subscribers. Upgrade to start creating seamless face swaps.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-64 w-full bg-muted rounded-lg flex items-center justify-center p-8">
                    <p className="text-muted-foreground text-center">
                        The Face Swap editor will appear here once you upgrade your plan.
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
              <CardTitle>Face Swap Settings</CardTitle>
              <CardDescription>Upload your source and target media to perform a face swap.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="source-upload">Source Face</Label>
                  <Input id="source-upload" type="file" />
                  <p className="text-xs text-muted-foreground">Image of the face to use.</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="target-upload">Target Image/Video</Label>
                  <Input id="target-upload" type="file" />
                  <p className="text-xs text-muted-foreground">Media to apply the face onto.</p>
                </div>
              </div>
              <div className="space-y-4">
                <Label>Or use a saved character</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a saved character's face" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="char-1">Character 1 - 'Astra'</SelectItem>
                    <SelectItem value="char-2">Character 2 - 'Riven'</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="intensity">Intensity: Medium</Label>
                <Slider id="intensity" defaultValue={[50]} />
              </div>
            </CardContent>
            <CardFooter>
              <Button size="lg">
                <Swords className="mr-2 h-4 w-4" />
                Perform Swap
              </Button>
            </CardFooter>
          </Card>
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Before</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-square relative bg-muted rounded-lg">
                  {beforeImage && <Image src={beforeImage.imageUrl} alt="Before swap" fill className="object-cover rounded-lg" data-ai-hint={beforeImage.imageHint} />}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>After</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-square relative bg-muted rounded-lg">
                  {afterImage && <Image src={afterImage.imageUrl} alt="After swap" fill className="object-cover rounded-lg" data-ai-hint={afterImage.imageHint} />}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
