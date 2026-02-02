
"use client";

import { PageHeader } from "@/components/page-header";
import { HybridAdForm } from "./hybrid-ad-form";
import { Upload, User, Sparkles, X } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAppData } from "../_context/app-context";
import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";


const onboardingSteps = [
  { icon: Upload, title: "1. Upload Video", description: "Start with your real-world footage." },
  { icon: User, title: "2. Select Influencer", description: "Choose a character from your projects." },
  { icon: Sparkles, title: "3. Preview & Export", description: "Combine everything and export your ad." },
];

function HybridAdOnboarding({ onDismiss }: { onDismiss: () => void }) {
  return (
      <Card className="mb-8 relative border-primary/50">
          <CardHeader>
              <CardTitle>Welcome to AI Presenter Mode!</CardTitle>
              <CardDescription>Follow these simple steps to create a hybrid ad with your AI influencer.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {onboardingSteps.map((step) => (
                    <div key={step.title} className="p-4 flex items-start gap-4 rounded-lg bg-muted/40 border">
                        <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary">
                            <step.icon className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="font-semibold text-sm">{step.title}</p>
                            <p className="text-xs text-muted-foreground">{step.description}</p>
                        </div>
                    </div>
                ))}
            </div>
          </CardContent>
          <Button variant="ghost" size="icon" className="absolute top-4 right-4 h-8 w-8" onClick={onDismiss}>
              <X className="h-4 w-4" />
              <span className="sr-only">Dismiss</span>
          </Button>
      </Card>
  );
}


function TierSelector({ userTier, setUserTier }: { userTier: 'free' | 'pro' | 'premium', setUserTier: (tier: 'free' | 'pro' | 'premium') => void }) {
    return (
        <Card className="mb-8">
            <CardHeader>
                <CardTitle>Plan Simulator</CardTitle>
                <CardDescription>Switch between plans to see feature gating in action.</CardDescription>
            </CardHeader>
            <CardContent>
                <Select value={userTier} onValueChange={(v: 'free'|'pro'|'premium') => setUserTier(v)}>
                    <SelectTrigger>
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="free">Free Plan</SelectItem>
                        <SelectItem value="pro">Pro Plan (Most Popular)</SelectItem>
                        <SelectItem value="premium">Premium Plan</SelectItem>
                    </SelectContent>
                </Select>
            </CardContent>
        </Card>
    );
}


export default function HybridAdPage() {
  const { userTier, setUserTier } = useAppData();
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    const hasCompletedOnboarding = localStorage.getItem('virtubrand_hybrid_onboarding_completed');
    if (hasCompletedOnboarding !== 'true') {
        setShowOnboarding(true);
    }
  }, []);

  const handleDismissOnboarding = () => {
    setShowOnboarding(false);
    localStorage.setItem('virtubrand_hybrid_onboarding_completed', 'true');
  }

  return (
    <div>
      <PageHeader
        title="AI Presenter Mode"
        description="Combine real-world footage with your AI influencer for dynamic, engaging ads."
      />
      <TierSelector userTier={userTier} setUserTier={setUserTier} />
      {showOnboarding && <HybridAdOnboarding onDismiss={handleDismissOnboarding} />}
      <HybridAdForm userTier={userTier} />
    </div>
  );
}
