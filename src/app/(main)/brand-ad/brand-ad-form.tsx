"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { handleGenerateBrandAd } from "@/app/actions";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2, BotMessageSquare } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { adScriptTemplates } from "@/lib/data";
import { Label } from "@/components/ui/label";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

const brandAdSchema = z.object({
  productMedia: z.any()
    .refine((file) => !!file, "Product media is required.")
    .refine((file) => file?.size <= MAX_FILE_SIZE, `Max file size is 5MB.`)
    .refine(
      (file) => ACCEPTED_IMAGE_TYPES.includes(file?.type),
      ".jpg, .jpeg, .png and .webp files are accepted."
    ),
  adScript: z.string().min(10, "Ad script must be at least 10 characters.").max(500),
  aiVoiceGender: z.enum(["male", "female", "neutral"]),
  aiVoiceEmotion: z.enum(["confident", "friendly", "excited"]),
});

type BrandAdFormValues = z.infer<typeof brandAdSchema>;

export function BrandAdForm() {
  const [outputMedia, setOutputMedia] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const { toast } = useToast();
  const productPlaceholder = PlaceHolderImages.find(p => p.id === 'product-image');

  const form = useForm<BrandAdFormValues>({
    resolver: zodResolver(brandAdSchema),
    defaultValues: {
      adScript: "",
      aiVoiceGender: "female",
      aiVoiceEmotion: "friendly",
    },
  });

  const fileToDataUri = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const onSubmit = async (values: BrandAdFormValues) => {
    setIsPending(true);
    setOutputMedia(null);
    try {
      const productMediaDataUri = await fileToDataUri(values.productMedia);
      const result = await handleGenerateBrandAd({ ...values, productMediaDataUri });

      if (result.success && result.data?.adVideoDataUri) {
        setOutputMedia(result.data.adVideoDataUri);
        toast({ title: "Success!", description: "Your brand ad audio is ready." });
      } else {
        throw new Error(result.error || "There was an issue generating your brand ad audio.");
      }
    } catch (error) {
      toast({ variant: "destructive", title: "Uh oh!", description: (error as Error).message });
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <Card className="lg:col-span-2">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle>Ad Creation Settings</CardTitle>
              <CardDescription>
                Provide your product and script to generate the ad.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="productMedia"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Product Image/Video</FormLabel>
                    <FormControl>
                      <Input type="file" onChange={(e) => field.onChange(e.target.files?.[0])} />
                    </FormControl>
                    <FormDescription>Upload a photo of your product (max 5MB).</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                   <Label>Ad Script</Label>
                    <Select onValueChange={(value) => form.setValue('adScript', value)}>
                        <SelectTrigger className="w-[200px] h-8 text-xs">
                            <SelectValue placeholder="Use a template..." />
                        </SelectTrigger>
                        <SelectContent>
                            {adScriptTemplates.map(template => (
                                <SelectItem key={template.value} value={template.template}>{template.label}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <FormField
                  control={form.control}
                  name="adScript"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea placeholder="Your ad script here..." rows={4} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="aiVoiceGender"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>AI Voice Gender</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="female">Female</SelectItem>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="neutral">Neutral</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="aiVoiceEmotion"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>AI Voice Emotion</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="friendly">Friendly</SelectItem>
                          <SelectItem value="confident">Confident</SelectItem>
                          <SelectItem value="excited">Excited</SelectItem>
                        </SelectContent>
                      </Select>
                       <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button size="lg" type="submit" disabled={isPending}>
                {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <BotMessageSquare className="mr-2 h-4 w-4" />}
                Auto-Generate Ad
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      <Card>
          <CardHeader>
            <CardTitle>Output</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center p-4">
                {outputMedia ? (
                    <audio controls src={outputMedia} className="w-full" />
                ) : (
                    <p className="text-muted-foreground text-center">Your generated ad audio will appear here.</p>
                )}
            </div>
             <CardDescription className="mt-4 text-center">Note: Video generation is mocked. This output is the generated audio.</CardDescription>
          </CardContent>
        </Card>
    </div>
  );
}
