
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Palette, Sparkles } from 'lucide-react';

const creationTypes = [
  { value: "characters", label: "Characters", keyword: "character" },
  { value: "images", label: "Images", keyword: "image" },
  { value: "videos", label: "Videos", keyword: "video" },
  { value: "ads", label: "Ads", keyword: "ad" },
  { value: "swaps", label: "Face Swaps", keyword: "swap" },
];

const allCreations = PlaceHolderImages.filter(img => img.id.startsWith('creation-'));

const getCreationLink = (creationType: string) => {
    switch (creationType) {
        case 'characters': return '/character-builder';
        case 'images': return '/image-generation';
        case 'videos': return '/video-generation';
        case 'ads': return '/create-ad';
        case 'swaps': return '/face-swap';
        default: return '/create-ad';
    }
};

export default function MyCreationsPage() {
  return (
    <div>
      <PageHeader
        title="My Creations"
        description="A gallery of all your generated assets. Manage, edit, and reuse your creations."
      />
      <Tabs defaultValue="images" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 mb-6">
          {creationTypes.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {creationTypes.map((tab) => {
          const filteredCreations = allCreations.filter(c => 
            c.description.toLowerCase().includes(tab.keyword) || 
            (tab.keyword === 'character' && c.description.toLowerCase().includes('portrait'))
          );

          return (
            <TabsContent key={tab.value} value={tab.value}>
              {filteredCreations.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                  {filteredCreations.map((creation, index) => (
                    <Card key={`${tab.value}-${index}`} className="overflow-hidden group">
                      <CardContent className="p-0">
                        <div className="aspect-square relative">
                          <Image
                            src={creation.imageUrl}
                            alt={`Creation ${index + 1}`}
                            fill
                            className="object-cover transition-transform group-hover:scale-105"
                            data-ai-hint={creation.imageHint}
                          />
                           <div className="absolute inset-0 bg-black/20" />
                           <div className="absolute bottom-2 left-2 text-white">
                             <p className="font-bold text-sm">Creation #{index + 1}</p>
                           </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                   <Card className="border-dashed flex items-center justify-center aspect-square">
                     <p className="text-muted-foreground text-sm p-4 text-center">
                        <Link href={getCreationLink(tab.value)}>
                            <Button variant="ghost">Create new {tab.label.slice(0, -1).toLowerCase()}</Button>
                        </Link>
                     </p>
                   </Card>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-16 text-center">
                    <div className="mb-4 rounded-full border border-dashed p-4">
                        <Palette className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold">Ready to create your first {tab.label.slice(0, -1).toLowerCase()}?</h3>
                    <p className="mt-2 mb-6 text-muted-foreground">
                        Creations you make will appear in your gallery.
                    </p>
                    <Link href={getCreationLink(tab.value)}>
                        <Button size="lg">
                            <Sparkles className="mr-2 h-4 w-4" />
                            Create a new {tab.label.slice(0, -1).toLowerCase()}
                        </Button>
                    </Link>
                    <p className="mt-6 text-xs text-muted-foreground">
                        Influencer Automation Studio (IAS)
                    </p>
                </div>
              )}
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}
