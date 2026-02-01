
import { PageHeader } from "@/components/page-header";
import { HybridAdForm } from "./hybrid-ad-form";
import { Upload, User, Layout, Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/card';


const steps = [
  { icon: Upload, title: "Step 1: Upload Video", description: "Start with your real-world footage." },
  { icon: User, title: "Step 2: Select Influencer", description: "Choose a character from your projects." },
  { icon: Layout, title: "Step 3: Adjust Settings", description: "Position and style your AI presenter." },
  { icon: Sparkles, title: "Step 4: Generate Ad", description: "Combine everything into your final ad." },
];

function HybridAdStepper() {
  return (
      <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {steps.map((step) => (
                  <Card key={step.title} className="bg-muted/40">
                      <div className="p-4 flex items-start gap-4">
                        <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary">
                            <step.icon className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="font-semibold text-sm">{step.title}</p>
                            <p className="text-xs text-muted-foreground">{step.description}</p>
                        </div>
                      </div>
                  </Card>
              ))}
          </div>
      </div>
  );
}


export default function HybridAdPage() {
  return (
    <div>
      <PageHeader
        title="Hybrid Ad Mode"
        description="Combine real-world footage with your AI influencer for dynamic, engaging ads."
      />
      <HybridAdStepper />
      <HybridAdForm />
    </div>
  );
}
