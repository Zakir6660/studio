
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Check, X, Infinity } from "lucide-react";
import { cn } from "@/lib/utils";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const plans = [
  {
    name: "Free",
    price: "$0",
    priceSub: "/ month",
    description: "Perfect for trying out VirtuBrand before you scale.",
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
    description: "Best for creators, freelancers, and growing teams.",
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
    note: "Remove the watermark & deliver client-ready ads."
  },
  {
    name: "Premium",
    price: "$79",
    priceSub: "/ month",
    description: "Built for agencies, brands, and power users.",
    features: [
      "All Pro features",
      "Multiple characters per project (Coming Soon)",
      "Advanced analytics (Coming Soon)",
      "Priority support badge",
      "Early access to new AI features",
    ],
    cta: "Upgrade to Premium",
    disabled: true,
    note: "Get early access to the latest AI features."
  },
];

const featureComparison = [
  { feature: "Watermark-Free Exports", free: false, pro: true, premium: true },
  { feature: "Daily Exports", free: "3", pro: "Unlimited", premium: "Unlimited" },
  { feature: "Projects", free: "2", pro: "Unlimited", premium: "Unlimited" },
  { feature: "Brand Kits", free: "1", pro: "5", premium: "Unlimited" },
  { feature: "Full Template Library", free: false, pro: true, premium: true },
  { feature: "Client Preview without Watermark", free: false, pro: true, premium: true },
  { feature: "Export History & Versioning", free: false, pro: true, premium: true },
  { feature: "Advanced Analytics", free: false, pro: false, premium: true, isComingSoon: true },
  { feature: "Early Access to New AI Features", free: false, pro: false, premium: true, isComingSoon: true },
];

const FeatureCell = ({ value }: { value: boolean | string }) => {
  if (typeof value === 'boolean') {
    return value ? <Check className="h-5 w-5 text-green-500 mx-auto" /> : <X className="h-5 w-5 text-muted-foreground mx-auto" />;
  }
  if (value === "Unlimited") {
    return <Infinity className="h-5 w-5 mx-auto" />;
  }
  return <p className="text-center font-medium">{value}</p>;
};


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
              {plan.note && <CardDescription className="!mt-2 text-xs italic">{plan.note}</CardDescription>}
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

       <div className="mt-8 text-center text-sm text-muted-foreground space-y-1">
          <p>No lifetime plans. Cancel anytime. No credit card required (for now).</p>
      </div>

      <Card className="mt-12">
        <CardHeader>
          <CardTitle>Feature Comparison</CardTitle>
          <CardDescription>A detailed look at what each plan offers.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="w-full overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[35%] md:w-[40%]">Feature</TableHead>
                  <TableHead className="text-center">Free</TableHead>
                  <TableHead className="text-center">Pro</TableHead>
                  <TableHead className="text-center">Premium</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {featureComparison.map((item) => (
                  <TableRow key={item.feature}>
                    <TableCell className="font-medium">
                      {item.feature}
                      {item.isComingSoon && <span className="ml-2 text-xs text-primary font-normal">(Coming Soon)</span>}
                    </TableCell>
                    <TableCell>
                      <FeatureCell value={item.free} />
                    </TableCell>
                    <TableCell>
                      <FeatureCell value={item.pro} />
                    </TableCell>
                    <TableCell>
                      <FeatureCell value={item.premium} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card className="mt-12">
        <CardHeader>
          <CardTitle>Frequently Asked Questions</CardTitle>
          <CardDescription>
            Have questions? We've got answers.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>Is there a free plan?</AccordionTrigger>
              <AccordionContent>
                Yes! Our Free plan is perfect for trying out VirtuBrand's core features. It includes watermarked exports and has limits on projects and exports, but gives you a great feel for what's possible.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Can I cancel anytime?</AccordionTrigger>
              <AccordionContent>
                Absolutely. You can manage your subscription from your account settings. If you cancel, you'll retain access to your plan's features until the end of your billing cycle.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Will new AI features cost extra?</AccordionTrigger>
              <AccordionContent>
                Our Premium plan includes early access to all new AI features at no extra cost. We're constantly innovating, and our Premium users are the first to experience the future of AI content creation.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>

    </div>
  );
}
