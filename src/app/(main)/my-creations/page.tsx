import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

const creationTypes = [
  { value: "characters", label: "Characters" },
  { value: "images", label: "Images" },
  { value: "videos", label: "Videos" },
  { value: "ads", label: "Ads" },
  { value: "swaps", label: "Face Swaps" },
];

const mockCreations = PlaceHolderImages.filter(img => img.id.startsWith('creation-'));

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

        {creationTypes.map((tab) => (
          <TabsContent key={tab.value} value={tab.value}>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {mockCreations.map((creation, index) => (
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
                 <p className="text-muted-foreground text-sm">Create new {tab.label.slice(0, -1)}</p>
               </Card>
            </div>
             {mockCreations.length === 0 && (
                <div className="text-center py-16 rounded-lg border-2 border-dashed">
                    <h3 className="text-lg font-semibold">No {tab.label} Yet</h3>
                    <p className="text-muted-foreground mt-1">Start creating to see your work here.</p>
                </div>
             )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
