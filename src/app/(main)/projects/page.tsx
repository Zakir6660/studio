
'use client';

import { useAppData } from "../_context/app-context";
import { PageHeader } from "@/components/page-header";
import { ProjectManager } from "@/components/character-builder/project-manager";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Project } from "@/lib/types";

export default function ProjectsPage() {
    const { isLoading, projects, activeProjectId, setActiveProjectId, setProjects, tierLimits } = useAppData();
    const { toast } = useToast();
    
    if (isLoading) {
        return <Loader2 className="animate-spin" />;
    }

    const handleNewProject = (name: string) => {
        if (projects.length >= tierLimits.projects) {
            toast({
                variant: 'destructive',
                title: 'Project Limit Reached',
                description: `Upgrade to Pro for unlimited projects.`,
            });
            return;
        }
        const activeProject = projects.find(p => p.id === activeProjectId) || projects[0];
        const newProject: Project = {
          id: new Date().toISOString(),
          name: name || `Project ${projects.length + 1}`,
          character: activeProject.character,
          settings: activeProject.settings,
          activeTemplateId: null,
          activeBrandKitId: activeProject.activeBrandKitId,
          exportHistory: [],
          status: 'Pending',
          feedbackNotes: '',
          statusTimestamp: null,
        };
        setProjects(prev => [...prev, newProject]);
        setActiveProjectId(newProject.id);
        toast({ title: 'Project Created', description: `Now working on your new project: "${newProject.name}".` });
      };
      
      const handleDuplicateProject = (id: string) => {
        if (projects.length >= tierLimits.projects) {
            toast({
                variant: 'destructive',
                title: 'Project Limit Reached',
                description: `Upgrade to Pro for unlimited projects.`,
            });
            return;
        }
        const projectToDuplicate = projects.find(p => p.id === id);
        if (!projectToDuplicate) return;
        const newProject: Project = {
            ...projectToDuplicate,
            id: new Date().toISOString(),
            name: `${projectToDuplicate.name} (Copy)`,
        };
        setProjects(prev => [...prev, newProject]);
        setActiveProjectId(newProject.id);
        toast({ title: 'Project Duplicated', description: `Now working on "${newProject.name}".`});
      };
    
      const handleDuplicateAsVariant = (id: string) => {
        if (projects.length >= tierLimits.projects) {
            toast({
                variant: 'destructive',
                title: 'Project Limit Reached',
                description: `Upgrade to Pro for unlimited projects.`,
            });
            return;
        }
        const projectToDuplicate = projects.find(p => p.id === id);
        if (!projectToDuplicate) return;
    
        const baseName = projectToDuplicate.name.replace(/ – V\d+$/, '').trim();
        const escapedBaseName = baseName.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
        const variantRegex = new RegExp(`^${escapedBaseName} – V(\\d+)$`);
        
        let maxVersion = 0;
        projects.forEach(p => {
            const match = p.name.match(variantRegex);
            if (match && match[1]) {
                const version = parseInt(match[1], 10);
                if (version > maxVersion) maxVersion = version;
            }
        });
        
        const newVersion = maxVersion + 1;
        const newVariantName = `${baseName} – V${newVersion}`;
    
        const newProject: Project = {
            ...projectToDuplicate,
            id: new Date().toISOString(),
            name: newVariantName,
        };
    
        setProjects(prev => [...prev, newProject]);
        setActiveProjectId(newProject.id);
        toast({ title: 'Variant Created', description: `Now working on "${newVariantName}".` });
      };
    
      const handleRenameProject = (id: string, newName: string) => {
        setProjects(prev => prev.map(p => p.id === id ? { ...p, name: newName } : p));
        toast({ title: 'Project Renamed' });
      };
      
      const handleDeleteProject = (id: string) => {
        if (projects.length === 1) {
            toast({ variant: 'destructive', title: 'Action Not Allowed', description: 'You need at least one project to work on.' });
            return;
        }
        const projectToDelete = projects.find(p => p.id === id);
        if (!projectToDelete) return;
        
        setProjects(prev => prev.filter(p => p.id !== id));
        if (activeProjectId === id) {
            setActiveProjectId(projects.find(p => p.id !== id)?.id || null);
        }
        toast({ variant: 'destructive', title: 'Project Deleted', description: `"${projectToDelete.name}" was deleted.` });
      };

    return (
        <div>
            <PageHeader title="Projects" description="Manage all your projects, create new ones, and switch between them." />
            <ProjectManager 
                projects={projects}
                activeProjectId={activeProjectId}
                onSelectProject={setActiveProjectId}
                onNewProject={handleNewProject}
                onDuplicateProject={handleDuplicateProject}
                onDuplicateAsVariant={handleDuplicateAsVariant}
                onRenameProject={handleRenameProject}
                onDeleteProject={handleDeleteProject}
                showCreate={true}
                showManagement={true}
            />
        </div>
    );
}
