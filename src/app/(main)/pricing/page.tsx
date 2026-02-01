import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Free",
    price: "$0",
    priceSub: "/ month",
    description: "For individuals getting started.",
    features: [
      "Watermarked exports",
      "3 exports per day",
      "2 projects",
      "1 brand kit",
      "Basic templates",
    ],
    cta: "You are on this plan",
    disabled: true,
  },
  {
    name: "Pro",
    price: "$29",
    priceSub: "/ month",
    description: "For professionals and growing teams.",
    isPopular: true,
    features: [
      "No watermarks",
      "Unlimited exports",
      "Unlimited projects",
      "5 brand kits",
      "Full template library",
      "Client preview without watermark",
      "Export history & versioning",
    ],
    cta: "Upgrade to Pro",
    disabled: true,
  },
  {
    name: "Premium",
    price: "$79",
    priceSub: "/ month",
    description: "For agencies and power users.",
    features: [
      "All Pro features",
      "Multiple characters per project (Coming Soon)",
      "Advanced analytics (Coming Soon)",
      "Priority support badge",
      "Early access to new AI features",
    ],
    cta: "Upgrade to Premium",
    disabled: true,
  },
];

export default function PricingPage() {
  return (
    <div>
      <PageHeader
        title="Choose Your Plan"
        description="Unlock more power and creativity with a plan that fits your needs. All prices are placeholders."
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {plans.map((plan) => (
          <Card key={plan.name} className={cn("flex flex-col", plan.isPopular ? "border-primary border-2 shadow-lg" : "")}>
            <CardHeader>
              {plan.isPopular && <p className="text-primary font-semibold mb-2">Most Popular</p>}
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
              <div className="pt-4">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">{plan.priceSub}</span>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="space-y-3">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" disabled={plan.disabled} variant={plan.isPopular ? 'default' : (plan.name === 'Free' ? 'outline' : 'secondary')}>
                {plan.cta}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
