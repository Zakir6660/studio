
"use client";

import { useState, useEffect } from "react";
import { useAppData } from "../_context/app-context";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import type { Project } from "@/lib/types";
import {
  Layers,
  Package,
  CheckCircle,
  AlertCircle,
  Loader2,
  PlusSquare,
  Sparkles,
  Star,
  Circle,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

type AnalyticsData = {
  totalProjects: number;
  totalExports: number;
  approvedProjects: number;
  needsChangesProjects: number;
};

export default function AnalyticsPage() {
  const { authUser, projects, isLoading: isAppLoading } = useAppData();
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [showChecklist, setShowChecklist] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);

  useEffect(() => {
    if (!isAppLoading) {
      if (projects.length > 0) {
        const totalProjects = projects.length;
        const totalExports = projects.reduce(
          (sum, p) => sum + (p.exportHistory?.length || 0),
          0
        );
        const approvedProjects = projects.filter(
          (p) => p.status === "Approved"
        ).length;
        const needsChangesProjects = projects.filter(
          (p) => p.status === "Needs Changes"
        ).length;

        setAnalytics({
          totalProjects,
          totalExports,
          approvedProjects,
          needsChangesProjects,
        });
      } else {
        setAnalytics({
          totalProjects: 0,
          totalExports: 0,
          approvedProjects: 0,
          needsChangesProjects: 0,
        });
      }
    }
  }, [projects, isAppLoading]);
  
  useEffect(() => {
    if (isAppLoading) return;

    const dismissed = localStorage.getItem('virtubrand_onboarding_dismissed') === 'true';
    if (!dismissed) {
        const steps: string[] = [];
        // A custom influencer is created when a project is renamed from "Default Project" or a new one is added.
        const hasCreatedInfluencer = projects.length > 1 || (projects.length === 1 && projects[0].name !== 'Default Project');
        const hasExported = projects.some(p => p.exportHistory && p.exportHistory.length > 0);

        if (hasCreatedInfluencer) {
            steps.push('create-influencer');
        }
        if (hasExported) {
            // If they've exported, they've implicitly created a video and shared it.
            steps.push('create-video');
            steps.push('export-share');
        }
        
        setCompletedSteps(steps);
        // Show if not all steps are completed.
        if (steps.length < 3) {
            setShowChecklist(true);
        } else {
            // If all steps are done, automatically dismiss.
            localStorage.setItem('virtubrand_onboarding_dismissed', 'true');
            setShowChecklist(false);
        }
    }
  }, [projects, isAppLoading]);

  const handleDismissChecklist = () => {
    localStorage.setItem('virtubrand_onboarding_dismissed', 'true');
    setShowChecklist(false);
  };

  const checklistItems = [
    { id: 'create-influencer', text: 'Create a unique AI Influencer', href: '/projects' },
    { id: 'create-video', text: 'Produce your first video ad', href: '/create-ad' },
    { id: 'export-share', text: 'Export & share your creation', href: '/character-builder' },
  ];


  if (isAppLoading || !authUser || analytics === null) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Loader2 className="h-6 w-6 animate-spin" />
          <p>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  // Show empty state for new users (1 default project, 0 exports)
  if (analytics.totalProjects === 1 && analytics.totalExports === 0 && projects[0]?.name === 'Default Project') {
    return (
      <div>
        <PageHeader
          title={`Welcome, ${authUser?.name || 'Creator'}!`}
          description="Ready to bring your brand to life? Let's create your first AI-powered ad."
        />
        <div className="mt-8 flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-16 text-center">
            <div className="mb-4 rounded-full border border-dashed p-4">
                <Sparkles className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold">Your Dashboard is Ready</h3>
            <p className="mt-2 mb-6 text-muted-foreground">
                Start by creating a new ad with an AI influencer.
            </p>
            <Link href="/create-ad">
                <Button size="lg">
                    <PlusSquare className="mr-2 h-4 w-4" />
                    Create New Ad
                </Button>
            </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
        <div className="flex flex-wrap gap-4 justify-between items-start mb-8">
            <PageHeader
                title={`Welcome back, ${authUser.name}!`}
                description="Here's a summary of your projects and recent activity."
                className="mb-0"
            />
            <Link href="/create-ad">
                <Button size="lg" className="w-full sm:w-auto">
                    <PlusSquare className="mr-2" />
                    Create New Ad
                </Button>
            </Link>
        </div>
        {showChecklist && (
            <Card className="mb-8 relative">
                <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-7 w-7" onClick={handleDismissChecklist}>
                    <X className="h-4 w-4" />
                </Button>
                <CardHeader>
                    <CardTitle>Your Onboarding Checklist</CardTitle>
                    <CardDescription>Follow these steps to get the most out of IAS.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-4">
                        {checklistItems.map(item => (
                             <li key={item.id} className="flex items-center gap-3">
                                {completedSteps.includes(item.id) ? (
                                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                                ) : (
                                    <Circle className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                                )}
                                <Link href={item.href} className="text-sm font-medium hover:underline">
                                    <span className={completedSteps.includes(item.id) ? 'line-through text-muted-foreground' : 'text-foreground'}>
                                        {item.text}
                                    </span>
                                </Link>
                             </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        )}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
            <Layers className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.totalProjects}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Exports</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.totalExports}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approved</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.approvedProjects}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Needs Changes</CardTitle>
            <AlertCircle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {analytics.needsChangesProjects}
            </div>
          </CardContent>
        </Card>
      </div>
       <Card className="mt-8 border-primary">
            <CardHeader>
                <CardTitle>Go Premium for Advanced Analytics</CardTitle>
                <CardDescription>Upgrade for detailed insights, including template performance, export trends, and more detailed charts.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-48 w-full bg-muted rounded-lg flex items-center justify-center">
                    <p className="text-muted-foreground">Advanced charts and insights will appear here</p>
                </div>
            </CardContent>
            <CardFooter>
                <Link href="/pricing">
                    <Button variant="secondary">
                        <Star className="mr-2" />
                        Explore Premium Plans
                    </Button>
                </Link>
            </CardFooter>
       </Card>
    </div>
  );
}
