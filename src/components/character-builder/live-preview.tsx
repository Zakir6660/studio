"use client";

import { Character } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "../ui/button";
import { Play } from "lucide-react";

type LivePreviewProps = {
  character: Character;
};

export function LivePreview({ character }: LivePreviewProps) {
  const defaultImage = PlaceHolderImages.find(img => img.id === 'char-preview');

  // Create a seed from character properties to simulate visual changes
  const seed = `${character.height}${character.weight}${character.gender}${character.age}`.replace(/\s/g, '');

  const imageUrl = `https://picsum.photos/seed/${seed}/1024/1024`;

  return (
    <Card className="sticky top-20">
      <CardHeader>
        <CardTitle>Live Character Preview</CardTitle>
        <CardDescription>
         This is a live preview to understand how the character looks. Final AI output will be generated later.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="aspect-square relative overflow-hidden rounded-lg mb-4 bg-muted">
           <Image
            src={imageUrl}
            alt="Character Preview"
            fill
            className="object-cover"
            data-ai-hint={defaultImage?.imageHint}
            key={imageUrl} // Force re-render on URL change
          />
        </div>
        <div className="flex gap-2">
            <Button variant="secondary" className="w-full">
                Idle
            </Button>
             <Button variant="secondary" className="w-full">
                Walk
            </Button>
             <Button variant="default" className="w-full">
                <Play className="mr-2 h-4 w-4" /> Preview
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
