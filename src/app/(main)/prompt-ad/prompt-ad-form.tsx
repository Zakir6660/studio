
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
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
import { useToast } from "@/hooks/use-toast";
import { Loader2, Wand2, ArrowRight } from "lucide-react";

const durations = ["15", "30", "60", "90", "180"];

const promptAdSchema = z.object({
  prompt: z.string().min(20, "Prompt must be at least 20 characters."),
  duration: z.enum(["15", "30", "60", "90", "180"]),
});

type PromptAdFormValues = z.infer<typeof promptAdSchema>;

type AdStructure = {
  template: string;
  cta: string;
  influencerStyle: string;
  sections: {
    intro: number;
    main: number;
    outro: number;
  };
  showSubtitles: boolean;
};

// This is mock logic as requested.
const generateStructureFromPrompt = (prompt: string, duration: number): AdStructure => {
  const lowerCasePrompt = prompt.toLowerCase();
  let template = "General Showcase";
  let cta = "Learn More";
  let influencerStyle = "Female (Confident)";

  if (lowerCasePrompt.includes("sale") || lowerCasePrompt.includes("discount") || lowerCasePrompt.includes("offer")) {
    template = "Sales Promo";
    cta = "Shop Now!";
    influencerStyle = "Male (Energetic)";
  } else if (lowerCasePrompt.includes("new") || lowerCasePrompt.includes("introducing") || lowerCasePrompt.includes("launch")) {
    template = "Product Launch";
    cta = "Get Early Access";
    influencerStyle = "Female (Confident)";
  } else if (lowerCasePrompt.includes("story") || lowerCasePrompt.includes("journey")) {
    template = "Brand Story";
    cta = "Discover Our Story";
    influencerStyle = "Female (Soft)";
  }

  const intro = Math.round(duration * 0.15);
  const outro = Math.round(duration * 0.20);
  const main = duration - intro - outro;

  return {
    template,
    cta,
    influencerStyle,
    sections: { intro, main, outro },
    showSubtitles: duration > 30 || lowerCasePrompt.includes("explainer"),
  };
};

export function PromptAdForm() {
  const [generatedStructure, setGeneratedStructure] = useState<AdStructure | null>(null);
  const [isPending, setIsPending] = useState(false);
  const { toast } = useToast();

  const form = useForm<PromptAdFormValues>({
    resolver: zodResolver(promptAdSchema),
    defaultValues: {
      prompt: "",
      duration: "30",
    },
  });

  const onSubmit = async (values: PromptAdFormValues) => {
    setIsPending(true);
    setGeneratedStructure(null);

    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 500));

    try {
      const structure = generateStructureFromPrompt(values.prompt, parseInt(values.duration, 10));
      setGeneratedStructure(structure);
      toast({ title: "Success!", description: "Your ad structure has been generated." });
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
              <CardTitle>Prompt & Duration</CardTitle>
              <CardDescription>
                Describe your ad and choose its length.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="prompt"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ad Prompt</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., A fast-paced ad for a new energy drink, showing someone hiking and then feeling refreshed." rows={5} {...field} />
                    </FormControl>
                    <FormDescription>Be as descriptive as you like.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="duration"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Video Duration</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                      <SelectContent>
                        {durations.map((d) => (
                          <SelectItem key={d} value={d}>
                            {parseInt(d, 10) >= 60 ? `${parseInt(d, 10)/60} minute(s)` : `${d} seconds`}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button size="lg" type="submit" disabled={isPending}>
                {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                Generate Ad Structure
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      <Card>
          <CardHeader>
            <CardTitle>Generated Structure</CardTitle>
            <CardDescription>This is the auto-generated structure based on your prompt.</CardDescription>
          </CardHeader>
          <CardContent>
            {isPending && (
                <div className="flex items-center justify-center h-48 text-muted-foreground">
                    <Loader2 className="mr-2 h-6 w-6 animate-spin" />
                    <p>Generating...</p>
                </div>
            )}
            {!isPending && generatedStructure ? (
                <div className="space-y-4 text-sm">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Template:</span>
                        <span className="font-medium">{generatedStructure.template}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">CTA Text:</span>
                        <span className="font-medium">{generatedStructure.cta}</span>
                    </div>
                     <div className="flex justify-between">
                        <span className="text-muted-foreground">Influencer Style:</span>
                        <span className="font-medium">{generatedStructure.influencerStyle}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Subtitles:</span>
                        <span className="font-medium">{generatedStructure.showSubtitles ? 'On' : 'Off'}</span>
                    </div>
                    <div>
                        <p className="text-muted-foreground mb-1">Sections:</p>
                        <div className="flex items-center text-center font-medium">
                            <div className="p-2 bg-muted rounded-l-md flex-1">Intro<br/>({generatedStructure.sections.intro}s)</div>
                            <div className="p-2 bg-secondary flex-[3]">Main<br/>({generatedStructure.sections.main}s)</div>
                            <div className="p-2 bg-muted rounded-r-md flex-1">Outro<br/>({generatedStructure.sections.outro}s)</div>
                        </div>
                    </div>
                     <Button className="w-full mt-4" onClick={() => toast({title: "Coming Soon!", description: "Proceeding to the full video editor is not yet implemented."})}>
                        Proceed to Editor <ArrowRight className="ml-2" />
                     </Button>
                </div>
            ) : (
                 !isPending && (
                    <div className="aspect-video bg-muted rounded-lg flex items-center justify-center p-4">
                        <p className="text-muted-foreground text-center">Your generated ad structure will appear here.</p>
                    </div>
                 )
            )}
          </CardContent>
        </Card>
    </div>
  );
}
