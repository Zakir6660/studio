
'use client';

import { useAppData } from "../_context/app-context";
import { PageHeader } from "@/components/page-header";
import { FeedbackManager } from "@/components/character-builder/feedback-manager";
import { Loader2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { Project } from "@/lib/types";
import { format } from "date-fns";
import { CheckCircle, AlertCircle, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

export default function FeedbackPage() {
    const { isLoading, projects, setProjects, authUser, addNotification } = useAppData();
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const { toast } = useToast();

    if (isLoading) {
        return <Loader2 className="animate-spin" />;
    }

    const handleUpdateFeedback = (updates: { status: Project['status']; feedbackNotes: string }) => {
        if (!selectedProject) return;

        const projectBeforeUpdate = projects.find(p => p.id === selectedProject.id);
        if (projectBeforeUpdate && projectBeforeUpdate.status !== updates.status) {
            if (updates.status === 'Approved') {
                addNotification({
                    title: 'Project Approved',
                    description: `Your project "${projectBeforeUpdate.name}" has been approved.`,
                    type: 'feedback',
                    projectId: projectBeforeUpdate.id,
                });
            } else if (updates.status === 'Needs Changes') {
                addNotification({
                    title: 'Feedback Received',
                    description: `Your project "${projectBeforeUpdate.name}" has been updated with feedback.`,
                    type: 'feedback',
                    projectId: projectBeforeUpdate.id,
                });
            }
        }

        setProjects(prevProjects => prevProjects.map(p =>
            p.id === selectedProject.id
                ? {
                    ...p,
                    status: updates.status,
                    feedbackNotes: updates.feedbackNotes,
                    statusTimestamp: new Date().toISOString()
                }
                : p
        ));
        
        // Also update the selectedProject state to reflect changes instantly in the manager
        setSelectedProject(prev => prev ? {
             ...prev,
             status: updates.status,
             feedbackNotes: updates.feedbackNotes,
             statusTimestamp: new Date().toISOString()
        }: null);
        
        toast({ title: 'Feedback Updated' });
    };
    
    const getStatusBadge = (status: Project['status']) => {
        switch (status) {
            case 'Approved':
                return <Badge variant="default" className="bg-green-500 hover:bg-green-600"><CheckCircle className="mr-1 h-3 w-3" /> Approved</Badge>;
            case 'Needs Changes':
                return <Badge variant="destructive"><AlertCircle className="mr-1 h-3 w-3" /> Needs Changes</Badge>;
            case 'Pending':
            default:
                return <Badge variant="secondary"><Clock className="mr-1 h-3 w-3" /> Pending</Badge>;
        }
    };
    
    const pageTitle = authUser?.role === 'agency' ? "Client Feedback" : "Project Feedback";
    const pageDescription = authUser?.role === 'agency' 
        ? "Review and manage client feedback for all your projects."
        : "Review and manage feedback for all your projects.";


    return (
        <div>
            <PageHeader title={pageTitle} description={pageDescription} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Card className="md:col-span-1">
                    <CardHeader>
                        <CardTitle>All Projects</CardTitle>
                        <CardDescription>Select a project to view and manage its feedback.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        {projects.map(project => (
                             <div key={project.id}
                                className={`p-3 rounded-lg border cursor-pointer ${selectedProject?.id === project.id ? 'bg-secondary ring-2 ring-primary' : 'hover:bg-muted'}`}
                                onClick={() => setSelectedProject(project)}
                             >
                                <div className="flex justify-between items-center">
                                    <p className="font-semibold">{project.name}</p>
                                    {getStatusBadge(project.status)}
                                </div>
                                <p className="text-xs text-muted-foreground mt-1">
                                    Last update: {project.statusTimestamp ? format(new Date(project.statusTimestamp), "MMM d, yyyy") : 'N/A'}
                                </p>
                            </div>
                        ))}
                    </CardContent>
                </Card>
                <div className="md:col-span-2">
                    {selectedProject ? (
                        <FeedbackManager project={selectedProject} onUpdate={handleUpdateFeedback} />
                    ) : (
                        <Card className="flex items-center justify-center h-full border-dashed">
                            <p className="text-muted-foreground">Select a project to see its feedback.</p>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
}
