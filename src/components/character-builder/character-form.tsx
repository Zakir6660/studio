

      
"use client";

import { useState, useEffect } from "react";
import { Accordion } from "@/components/ui/accordion";
import { LivePreview } from "./live-preview";
import { Character, AdTemplate, LivePreviewSettings, BrandKit, Project, ExportRecord } from "@/lib/types";
import { BodyCard } from "./body-card";
import { FaceCard } from "./face-card";
import { EyesCard } from "./eyes-card";
import { HairCard } from "./hair-card";
import { SkinCard } from "./skin-card";
import { ClothingCard } from "./clothing-card";
import { ExtrasCard } from "./extras-card";
import { Button } from "../ui/button";
import { Loader2, Save, Trash2, Edit, Check, FilePlus, Copy, ChevronDown, Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { useToast } from "@/hooks/use-toast";
import { BrandKitManager } from "./brand-kit-manager";
import { ProjectManager } from "./project-manager";
import { ExportHistoryManager } from "./export-history-manager";
import { FeedbackManager } from "./feedback-manager";
import { OnboardingGuide } from "./onboarding-guide";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

const initialCharacter: Character = {
  gender: "Female",
  age: 25,
  height: 170,
  weight: 60,
  bodyType: "Athletic",
  faceShape: "Oval",
  jawline: "Defined",
  cheeks: "High",
  chin: "Pointed",
  nose: "Straight",
  lips: "Full",
  eyeColor: "Blue",
  eyeType: "Human",
  specialEyes: "None",
  hairType: "Wavy",
  hairLength: "Long",
  hairColor: "Blonde",
  beard: "None",
  skinTone: "#F1C4B9",
  skinMaterial: "Human",
  skinConditions: ["None"],
  surfacePatterns: "None",
  ears: "Human",
  horns: "None",
  teeth: "Normal",
  tongue: "Normal",
  top: "T-Shirt",
  bottom: "Pants",
  clothingColor: "#4A90E2",
  showLogo: false,
};

const initialSettings: LivePreviewSettings = {
    animationState: "idle",
    expressionState: "neutral",
    pose: "front",
    cameraView: "full",
    background: 'studio',
    script: "",
    subtitleStyle: { size: 'medium', background: true, color: '#FFFFFF', position: 'bottom' },
    brandOverlay: { name: '', logo: null, cta: '' },
    aspectRatio: '9:16',
    videoDuration: 5,
    isCaptureMode: false,
    watermark: 'VirtuBrand',
    showWatermarkOnPreview: true,
};

const defaultProject: Project = {
  id: 'default-project',
  name: 'Default Project',
  character: initialCharacter,
  settings: initialSettings,
  activeTemplateId: null,
  activeBrandKitId: null,
  exportHistory: [],
  status: 'Pending',
  feedbackNotes: '',
  statusTimestamp: null,
}

const TIER_LIMITS = {
  free: { projects: 2, brandKits: 1 },
  pro: { projects: Infinity, brandKits: 5 },
  premium: { projects: Infinity, brandKits: Infinity },
};

function TierSelector({ userTier, setUserTier }: { userTier: 'free' | 'pro' | 'premium', setUserTier: (tier: 'free' | 'pro' | 'premium') => void }) {
    return (
        <Card>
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

export function CharacterForm() {
  const [isLoading, setIsLoading] = useState(true);
  const [projects, setProjects] = useState<Project[]>([defaultProject]);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(defaultProject.id);
  const [templates, setTemplates] = useState<AdTemplate[]>([]);
  const [editingTemplateId, setEditingTemplateId] = useState<string | null>(null);
  const [editingTemplateName, setEditingTemplateName] = useState('');
  const [brandKits, setBrandKits] = useState<BrandKit[]>([]);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [isNewProjectDialogOpen, setNewProjectDialogOpen] = useState(false);
  const [newProjectNameForAction, setNewProjectNameForAction] = useState('');
  const { toast } = useToast();
  const [userTier, setUserTier] = useState<'free' | 'pro' | 'premium'>('free');
  const tierLimits = TIER_LIMITS[userTier];

  // --- Client-side Hydration ---
  useEffect(() => {
    try {
      const savedProjects = localStorage.getItem('virtubrand_projects');
      if (savedProjects) {
        const parsedProjects = JSON.parse(savedProjects);
        if (parsedProjects.length > 0) {
          setProjects(parsedProjects);
          setActiveProjectId(parsedProjects[0].id);
        }
      }

      const savedTemplates = localStorage.getItem('virtubrand_templates');
      if(savedTemplates) setTemplates(JSON.parse(savedTemplates));

      const savedBrandKits = localStorage.getItem('virtubrand_brandKits');
      if(savedBrandKits) setBrandKits(JSON.parse(savedBrandKits));
      
      const onboardingCompleted = localStorage.getItem('virtubrand_onboarding_completed');
      if (onboardingCompleted !== 'true') {
        setTimeout(() => setShowOnboarding(true), 500);
      }

    } catch (error) {
      console.error("Failed to load data from localStorage", error);
      toast({
        variant: "destructive",
        title: "Could not load data",
        description: "There was an issue loading your saved work. Using defaults.",
      });
    } finally {
      setIsLoading(false);
    }
  }, [toast]); // Empty dependency array ensures this runs once on mount on the client.

  // --- Data Persistence Effects ---
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('virtubrand_projects', JSON.stringify(projects));
    }
  }, [projects, isLoading]);
  
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('virtubrand_templates', JSON.stringify(templates));
    }
  }, [templates, isLoading]);

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('virtubrand_brandKits', JSON.stringify(brandKits));
    }
  }, [brandKits, isLoading]);
  // --------------------------------

  const handleOnboardingComplete = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('virtubrand_onboarding_completed', 'true');
    }
    setShowOnboarding(false);
    toast({ title: "You're all set!", description: "Let the creation begin!" });
  };
  // -------------------------

  const activeProject = projects.find(p => p.id === activeProjectId) || projects[0] || defaultProject;
  const { character, settings, activeBrandKitId, activeTemplateId } = activeProject;

  const updateProjectState = (getNewState: (project: Project) => Partial<Project>) => {
    if (!activeProjectId) return;
    setProjects(prevProjects => prevProjects.map(p => {
        if (p.id === activeProjectId) {
            return { ...p, ...getNewState(p) };
        }
        return p;
    }));
  };

  const updateCharacter = (updates: Partial<Character>) => {
    updateProjectState(p => ({ character: { ...p.character, ...updates } }));
  };

  const updateSettings = (updates: Partial<LivePreviewSettings>) => {
    updateProjectState(p => ({ settings: { ...p.settings, ...updates } }));
  };

  const setActiveTemplateId = (id: string | null) => {
    updateProjectState(() => ({ activeTemplateId: id }));
  };

  const setActiveBrandKitId = (id: string | null) => {
    const activeKit = brandKits.find(kit => kit.id === id);
    if (activeKit) {
        updateProjectState(p => ({
            activeBrandKitId: id,
            character: { ...p.character, clothingColor: activeKit.primaryColor },
            settings: {
                ...p.settings,
                brandOverlay: { ...p.settings.brandOverlay, name: activeKit.name, logo: activeKit.logo },
                subtitleStyle: activeKit.subtitleStyle,
                watermark: activeKit.watermarkText,
            }
        }));
        toast({ title: 'Brand Kit Applied', description: `"${activeKit.name}" is now active.`});
    } else {
        updateProjectState(p => ({
            activeBrandKitId: null,
            character: { ...p.character, clothingColor: initialCharacter.clothingColor },
            settings: {
                ...p.settings,
                brandOverlay: { ...initialSettings.brandOverlay },
                subtitleStyle: initialSettings.subtitleStyle,
                watermark: initialSettings.watermark,
            }
        }));
    }
  };

  const handleSaveProject = () => {
    if (!activeProjectId) return;
    // The state is always being synced. This button is for user confirmation.
    toast({ title: 'Project Saved', description: `Your project progress has been saved.` });
  };

  const handleNewProject = (name: string) => {
    if (projects.length >= tierLimits.projects) {
        toast({
            variant: 'destructive',
            title: 'Project Limit Reached',
            description: `Upgrade to Pro for unlimited projects.`,
        });
        return;
    }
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
  };
  
  const handleCreateNewProjectFromAction = () => {
    if (!newProjectNameForAction.trim()) {
        toast({ variant: 'destructive', title: 'Error', description: 'A project name is required.' });
        return;
    }
    if (projects.length >= tierLimits.projects) {
        toast({
            variant: 'destructive',
            title: 'Project Limit Reached',
            description: `Upgrade to Pro for unlimited projects.`,
        });
        setNewProjectDialogOpen(false);
        setNewProjectNameForAction('');
        return;
    }
    handleNewProject(newProjectNameForAction);
    toast({ title: 'Project Created', description: `Now working on your new project: "${newProjectNameForAction}".` });
    setNewProjectDialogOpen(false);
    setNewProjectNameForAction('');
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

    // Find the base name, e.g., "My Project" from "My Project – V2"
    const baseName = projectToDuplicate.name.replace(/ – V\d+$/, '').trim();

    // Escape special regex characters from baseName to safely use it in a RegExp
    const escapedBaseName = baseName.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    const variantRegex = new RegExp(`^${escapedBaseName} – V(\\d+)$`);
    
    let maxVersion = 0;
    projects.forEach(p => {
        const match = p.name.match(variantRegex);
        if (match && match[1]) {
            const version = parseInt(match[1], 10);
            if (version > maxVersion) {
                maxVersion = version;
            }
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
  
  const updateProjectFeedback = (updates: { status: Project['status']; feedbackNotes: string }) => {
    if (!activeProjectId) return;
    
    setProjects(prevProjects => prevProjects.map(p => 
      p.id === activeProjectId 
        ? { 
            ...p, 
            status: updates.status,
            feedbackNotes: updates.feedbackNotes,
            statusTimestamp: new Date().toISOString()
          } 
        : p
    ));
    toast({ title: 'Feedback Updated' });
  };

  const handleSaveTemplate = () => {
    const newTemplate: AdTemplate = {
      id: new Date().toISOString(),
      name: `Template ${templates.length + 1}`,
      character: { ...character },
      settings: { ...settings },
    };
    setTemplates(prev => [...prev, newTemplate]);
    setActiveTemplateId(newTemplate.id);
    toast({ title: 'Template Saved', description: `Your new template "${newTemplate.name}" is ready.` });
  };

  const handleLoadTemplate = (template: AdTemplate) => {
    updateProjectState(() => ({
      character: template.character,
      settings: template.settings,
      activeTemplateId: template.id
    }));
    toast({ title: 'Template Loaded', description: `The "${template.name}" template has been applied.` });
  };

  const handleDeleteTemplate = (templateId: string) => {
    setTemplates(prev => prev.filter(t => t.id !== templateId));
    if (activeTemplateId === templateId) {
        setActiveTemplateId(null);
    }
    toast({ variant: 'destructive', title: 'Template Deleted' });
  };

  const handleStartRename = (template: AdTemplate) => {
    setEditingTemplateId(template.id);
    setEditingTemplateName(template.name);
  };

  const handleConfirmRename = (templateId: string) => {
    setTemplates(prev => prev.map(t => t.id === templateId ? { ...t, name: editingTemplateName } : t));
    setEditingTemplateId(null);
    setEditingTemplateName('');
    toast({ title: 'Template Renamed' });
  };

  const handleExport = (newExportData: Omit<ExportRecord, 'id' | 'version' | 'timestamp'>) => {
    if (!activeProjectId) return;

    setProjects(prevProjects => {
      const newProjects = prevProjects.map(p => {
        if (p.id === activeProjectId) {
          const newVersion = (p.exportHistory?.length || 0) + 1;
          const newExport: ExportRecord = {
            ...newExportData,
            id: new Date().toISOString() + Math.random(),
            timestamp: new Date().toISOString(),
            version: newVersion,
          };
          const updatedHistory = [newExport, ...(p.exportHistory || [])];
          return { ...p, exportHistory: updatedHistory };
        }
        return p;
      });
      return newProjects;
    });
    toast({ title: 'Export Saved to History', description: 'This export is now saved in your project\'s history.' });
  };

  const handleRestoreVersion = (record: ExportRecord) => {
    updateProjectState(() => ({
      character: record.character,
      settings: record.settings,
    }));
    toast({ title: 'Version Restored', description: `You are now editing V${record.version} from your history.` });
  };

  const handleDuplicateFromHistory = (record: ExportRecord) => {
    const newProject: Project = {
      id: new Date().toISOString(),
      name: `${projects.find(p => p.id === activeProjectId)?.name || 'Project'} (V${record.version} Copy)`,
      character: record.character,
      settings: record.settings,
      activeTemplateId: null,
      activeBrandKitId: null,
      exportHistory: [],
      status: 'Pending',
      feedbackNotes: '',
      statusTimestamp: null,
    };
    setProjects(prev => [...prev, newProject]);
    setActiveProjectId(newProject.id);
    toast({ title: 'Project Duplicated from History', description: `A new project has been created from history: "${newProject.name}".` });
  };

  if (isLoading) {
    return (
        <div className="flex w-full h-[60vh] items-center justify-center gap-4 text-muted-foreground">
            <Loader2 className="h-8 w-8 animate-spin" />
            <p className="text-lg">Loading your workspace...</p>
        </div>
    );
  }

  return (
    <>
    {showOnboarding && <OnboardingGuide onComplete={handleOnboardingComplete} />}
     <div className="sticky top-14 lg:top-[60px] z-20 bg-background/95 backdrop-blur-sm py-2 px-4 mb-4 border-b flex items-center flex-wrap gap-2 -mx-4">
        <Dialog open={isNewProjectDialogOpen} onOpenChange={setNewProjectDialogOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm"><FilePlus className="mr-2 h-4 w-4" /> New Project</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader><DialogTitle>Create New Project</DialogTitle></DialogHeader>
                <div className="space-y-2">
                    <Label htmlFor="new-project-name-action">Project Name</Label>
                    <Input id="new-project-name-action" value={newProjectNameForAction} onChange={(e) => setNewProjectNameForAction(e.target.value)} placeholder="e.g., Winter Promo"/>
                </div>
                <Button onClick={handleCreateNewProjectFromAction}>Create Project</Button>
            </DialogContent>
        </Dialog>

        <Button variant="outline" size="sm" onClick={() => handleDuplicateProject(activeProjectId!)} disabled={!activeProjectId || projects.length >= tierLimits.projects}>
            <Copy className="mr-2 h-4 w-4" /> Duplicate
        </Button>
        
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" disabled={templates.length === 0}>
                    Apply Template <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
                {templates.length > 0 ? templates.map(template => (
                    <DropdownMenuItem key={template.id} onClick={() => handleLoadTemplate(template)}>
                        {template.name}
                    </DropdownMenuItem>
                )) : <DropdownMenuItem disabled>No templates saved</DropdownMenuItem>}
            </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" disabled={brandKits.length === 0}>
                    Apply Brand Kit <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
                {brandKits.length > 0 ? brandKits.map(kit => (
                    <DropdownMenuItem key={kit.id} onClick={() => setActiveBrandKitId(kit.id)}>
                        {kit.name}
                    </DropdownMenuItem>
                )) : <DropdownMenuItem disabled>No brand kits</DropdownMenuItem>}
            </DropdownMenuContent>
        </DropdownMenu>

        <div className="flex-grow"></div>

        <Button size="sm" onClick={() => updateSettings({ isCaptureMode: true })}>
            <Download className="mr-2 h-4 w-4" /> Export
        </Button>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-4">
        <TierSelector userTier={userTier} setUserTier={setUserTier} />
        <div id="project-manager-card">
          <ProjectManager
            projects={projects}
            activeProjectId={activeProjectId}
            onSelectProject={setActiveProjectId}
            onNewProject={handleNewProject}
            onDuplicateProject={handleDuplicateProject}
            onDuplicateAsVariant={handleDuplicateAsVariant}
            onRenameProject={handleRenameProject}
            onDeleteProject={handleDeleteProject}
          />
        </div>
        <Accordion id="character-builder-accordion" type="multiple" defaultValue={["body", "face"]} className="w-full">
          <BodyCard character={character} updateCharacter={updateCharacter} />
          <FaceCard character={character} updateCharacter={updateCharacter} />
          <EyesCard character={character} updateCharacter={updateCharacter} />
          <HairCard character={character} updateCharacter={updateCharacter} />
          <SkinCard character={character} updateCharacter={updateCharacter} />
          <ClothingCard character={character} updateCharacter={updateCharacter} />
          <ExtrasCard character={character} updateCharacter={updateCharacter} />
        </Accordion>
        <FeedbackManager
            project={activeProject}
            onUpdate={updateProjectFeedback}
        />
         <BrandKitManager
            brandKits={brandKits}
            setBrandKits={setBrandKits}
            activeBrandKitId={activeBrandKitId}
            setActiveBrandKitId={setActiveBrandKitId}
            limit={tierLimits.brandKits}
            userTier={userTier}
        />
         <Card>
            <CardHeader>
                <CardTitle>My Templates</CardTitle>
            </CardHeader>
            <CardContent>
                {templates.length === 0 ? (
                     <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 text-center">
                        <h3 className="text-lg font-semibold">Save Your First Template</h3>
                        <p className="mt-1 mb-4 text-sm text-muted-foreground">
                            Happy with your current setup? Save it as a template for easy reuse later.
                        </p>
                        <Button onClick={handleSaveTemplate}>
                            <FilePlus className="mr-2 h-4 w-4"/>
                            Save as Template
                        </Button>
                        <p className="mt-4 text-xs text-muted-foreground">
                            VirtuBrand: Create virtual influencers & brand videos
                        </p>
                    </div>
                ) : (
                    <div className="space-y-2">
                        {templates.map(template => (
                            <div key={template.id} className="flex items-center justify-between gap-2 p-2 rounded-md border">
                                {editingTemplateId === template.id ? (
                                    <Input 
                                        value={editingTemplateName}
                                        onChange={(e) => setEditingTemplateName(e.target.value)}
                                        className="h-8"
                                    />
                                ) : (
                                    <p className="font-medium">{template.name}</p>
                                )}
                                <div className="flex gap-1">
                                    {editingTemplateId === template.id ? (
                                        <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => handleConfirmRename(template.id)}><Check className="h-4 w-4" /></Button>
                                    ) : (
                                        <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => handleStartRename(template)}><Edit className="h-4 w-4" /></Button>
                                    )}
                                    <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => handleDeleteTemplate(template.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                                    <Button size="sm" variant={activeTemplateId === template.id ? 'secondary' : 'default'} onClick={() => handleLoadTemplate(template)}>Load</Button>
                                </div>
                            </div>
                        ))}
                         <Button className="mt-4 w-full" onClick={handleSaveTemplate}>
                            <FilePlus className="mr-2 h-4 w-4"/>
                            Save Current as New Template
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
        {userTier !== 'free' && (
            <ExportHistoryManager
                history={activeProject.exportHistory || []}
                onRestore={handleRestoreVersion}
                onDuplicate={handleDuplicateFromHistory}
            />
        )}
        <div className="flex gap-4">
            <Button size="lg" className="w-full" onClick={handleSaveProject}>
                <Save className="mr-2 h-4 w-4"/>
                Save Project
            </Button>
            <Button size="lg" className="w-full md:w-auto" variant="outline" onClick={handleSaveTemplate}>
                <FilePlus className="mr-2 h-4 w-4"/>
                Save as Template
            </Button>
        </div>
      </div>
      <div className="lg:col-span-1">
        <LivePreview 
            project={activeProject}
            character={character} 
            settings={settings} 
            updateSettings={updateSettings}
            onExport={handleExport}
            userTier={userTier}
        />
      </div>
    </div>
    </>
  );
}

    

    
