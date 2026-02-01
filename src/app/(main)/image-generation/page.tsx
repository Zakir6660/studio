import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Sparkles } from "lucide-react";
import Image from "next/image";

export default function ImageGenerationPage() {
  const outputImage = PlaceHolderImages.find(img => img.id === 'creation-1');

  return (
    <div>
      <PageHeader
        title="Image Generation"
        description="Bring your visions to life. Generate stunning images from characters, text, or even other images."
      />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Generation Settings</CardTitle>
            <CardDescription>Configure the parameters for your image generation.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="prompt">Prompt</Label>
              <Textarea id="prompt" placeholder="e.g., A futuristic character posing in a neon-lit city" rows={4} />
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="pose">Pose</Label>
                <Input id="pose" placeholder="e.g., Standing, confident, arms crossed" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="mood">Mood</Label>
                <Input id="mood" placeholder="e.g., Mysterious, joyful, somber" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="background">Background</Label>
              <Input id="background" placeholder="e.g., A dense forest, a minimalist studio, outer space" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="image-upload">Image to Image (Optional)</Label>
              <Input id="image-upload" type="file" />
            </div>
          </CardContent>
          <CardFooter>
            <Button size="lg">
              <Sparkles className="mr-2 h-4 w-4" />
              Generate Image
            </Button>
          </CardFooter>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Output</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-square relative bg-muted rounded-lg flex items-center justify-center">
              {outputImage ? (
                <Image
                  src={outputImage.imageUrl}
                  alt="Generated Image Output"
                  fill
                  className="object-cover rounded-lg"
                  data-ai-hint={outputImage.imageHint}
                />
              ) : (
                <p className="text-muted-foreground">Image will appear here</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
