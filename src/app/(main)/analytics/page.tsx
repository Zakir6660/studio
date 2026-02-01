
"use client";

import { useState, useEffect } from "react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Project, AdTemplate } from "@/lib/types";
import {
  Layers,
  Package,
  CheckCircle,
  AlertCircle,
  FileText,
  Loader2,
} from "lucide-react";
import { CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Star } from "lucide-react";

type AnalyticsData = {
  totalProjects: number;
  totalExports: number;
  approvedProjects: number;
  needsChangesProjects: number;
  mostUsedTemplate: string;
};

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // This code runs only on the client, so window and localStorage are available.
    try {
      const savedProjectsJSON = localStorage.getItem("virtubrand_projects");
      const savedTemplatesJSON = localStorage.getItem("virtubrand_templates");

      const projects: Project[] = savedProjectsJSON
        ? JSON.parse(savedProjectsJSON)
        : [];
      const templates: AdTemplate[] = savedTemplatesJSON
        ? JSON.parse(savedTemplatesJSON)
        : [];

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

        const templateCounts = projects.reduce<Record<string, number>>(
          (acc, project) => {
            if (project.activeTemplateId) {
              acc[project.activeTemplateId] =
                (acc[project.activeTemplateId] || 0) + 1;
            }
            return acc;
          },
          {}
        );

        let mostUsedTemplateName = "N/A";
        if (Object.keys(templateCounts).length > 0) {
          const mostUsedTemplateId = Object.keys(templateCounts).reduce((a, b) =>
            templateCounts[a] > templateCounts[b] ? a : b
          );
          const mostUsedTemplate = templates.find(
            (t) => t.id === mostUsedTemplateId
          );
          if (mostUsedTemplate) {
            mostUsedTemplateName = mostUsedTemplate.name;
          }
        }

        setAnalytics({
          totalProjects,
          totalExports,
          approvedProjects,
          needsChangesProjects,
          mostUsedTemplate: mostUsedTemplateName,
        });
      } else {
        setAnalytics({
          totalProjects: 0,
          totalExports: 0,
          approvedProjects: 0,
          needsChangesProjects: 0,
          mostUsedTemplate: "N/A",
        });
      }
    } catch (error) {
      console.error("Failed to parse analytics data from localStorage", error);
      setAnalytics({
        totalProjects: 0,
        totalExports: 0,
        approvedProjects: 0,
        needsChangesProjects: 0,
        mostUsedTemplate: "N/A",
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  if (isLoading) {
    return (
      <div>
        <PageHeader
          title="Usage Analytics"
          description="Get a clear overview of your creative activities and project statuses."
        />
        <div className="flex items-center gap-2 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin" />
          <p>Crunching the numbers...</p>
        </div>
      </div>
    );
  }

  if (!analytics || analytics.totalProjects === 0) {
    return (
      <div>
        <PageHeader
          title="Usage Analytics"
          description="Get a clear overview of your creative activities and project statuses."
        />
        <p className="text-muted-foreground">
          No analytics data yet. Let's get creating and see your progress here!
        </p>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Usage Analytics"
        description="Get a clear overview of your creative activities and project statuses."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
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
            <CardTitle className="text-sm font-medium">Approved Projects</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.approvedProjects}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Projects Needing Changes</CardTitle>
            <AlertCircle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {analytics.needsChangesProjects}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Most Used Template
            </CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold truncate" title={analytics.mostUsedTemplate}>
                {analytics.mostUsedTemplate}
            </div>
          </CardContent>
        </Card>
      </div>
       <Card className="mt-8 border-primary">
            <CardHeader>
                <CardTitle>Premium Analytics: Coming Soon</CardTitle>
                <CardDescription>Upgrade to Premium for advanced insights, including template performance, export trends, and more detailed charts.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-48 w-full bg-muted rounded-lg flex items-center justify-center">
                    <p className="text-muted-foreground">Advanced charts placeholder</p>
                </div>
            </CardContent>
            <CardFooter>
                <Link href="/pricing">
                    <Button variant="secondary">
                        <Star className="mr-2" />
                        View Pricing Plans
                    </Button>
                </Link>
            </CardFooter>
       </Card>
    </div>
  );
}
