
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
import { Save, Trash2, Edit, Check, FilePlus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { useToast } from "@/hooks/use-toast";
import { BrandKitManager } from "./brand-kit-manager";
import { ProjectManager } from "./project-manager";
import { ExportHistoryManager } from "./export-history-manager";
import { FeedbackManager } from "./feedback-manager";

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

export function CharacterForm() {
  const [character, setCharacter] = useState<Character>(initialCharacter);
  const [settings, setSettings] = useState<LivePreviewSettings>(initialSettings);
  
  const [projects, setProjects] = useState<Project[]>(() => {
    if (typeof window === 'undefined') return [defaultProject];
    try {
        const saved = localStorage.getItem('virtubrand_projects');
        const initial = saved ? JSON.parse(saved) : [defaultProject];
        return initial.length > 0 ? initial : [defaultProject];
    } catch {
        return [defaultProject];
    }
  });
  
  const [activeProjectId, setActiveProjectId] = useState<string | null>(() => {
    if (typeof window === 'undefined') return defaultProject.id;
    try {
        const saved = localStorage.getItem('virtubrand_projects');
        if (saved) {
            const initialProjects = JSON.parse(saved);
            if (initialProjects.length > 0) return initialProjects[0].id;
        }
        return defaultProject.id;
    } catch {
        return defaultProject.id;
    }
  });

  const [templates, setTemplates] = useState<AdTemplate[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
        const saved = localStorage.getItem('virtubrand_templates');
        return saved ? JSON.parse(saved) : [];
    } catch {
        return [];
    }
  });
  
  const [editingTemplateId, setEditingTemplateId] = useState<string | null>(null);
  const [editingTemplateName, setEditingTemplateName] = useState('');
  const [activeTemplateId, setActiveTemplateId] = useState<string | null>(null);
  
  const [brandKits, setBrandKits] = useState<BrandKit[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
        const saved = localStorage.getItem('virtubrand_brandKits');
        return saved ? JSON.parse(saved) : [];
    } catch {
        return [];
    }
  });
  const [activeBrandKitId, setActiveBrandKitId] = useState<string | null>(null);

  const { toast } = useToast();

  // --- Data Persistence Effects ---
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('virtubrand_projects', JSON.stringify(projects));
    }
  }, [projects]);
  
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('virtubrand_templates', JSON.stringify(templates));
    }
  }, [templates]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('virtubrand_brandKits', JSON.stringify(brandKits));
    }
  }, [brandKits]);
  // --------------------------------

  const updateCharacter = (updates: Partial<Character>) => {
    setCharacter((prev) => ({ ...prev, ...updates }));
  };

  const updateSettings = (updates: Partial<LivePreviewSettings>) => {
    setSettings((prev) => ({ ...prev, ...updates }));
  };
  
  // Load project state when activeProjectId changes
  useEffect(() => {
    const projectToLoad = projects.find(p => p.id === activeProjectId);
    if (projectToLoad) {
        setCharacter(projectToLoad.character);
        setSettings(projectToLoad.settings);
        setActiveBrandKitId(projectToLoad.activeBrandKitId);
        setActiveTemplateId(projectToLoad.activeTemplateId);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeProjectId, projects]); // Added projects to dependency array
  
  // This effect synchronizes any changes in local state (character, settings) back to the projects array.
  useEffect(() => {
    if (!activeProjectId) return;
    setProjects(prevProjects => prevProjects.map(p => {
        if (p.id === activeProjectId) {
            // Only update if there's a difference to prevent infinite loops
            if (p.character !== character || p.settings !== settings || p.activeBrandKitId !== activeBrandKitId || p.activeTemplateId !== activeTemplateId) {
                return {
                    ...p,
                    character,
                    settings,
                    activeBrandKitId,
                    activeTemplateId,
                };
            }
        }
        return p;
    }));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [character, settings, activeBrandKitId, activeTemplateId, activeProjectId]);


  const handleSaveProject = () => {
    if (!activeProjectId) return;
    // The state is already being synced by the useEffect above.
    // This button gives the user a sense of manual control and confirmation.
    toast({ title: 'Project Saved!', description: `Your changes to the current project have been saved.` });
  };

  const handleNewProject = (name: string) => {
    const newProject: Project = {
      id: new Date().toISOString(),
      name: name || `Project ${projects.length + 1}`,
      character: initialCharacter,
      settings: initialSettings,
      activeTemplateId: null,
      activeBrandKitId: null,
      exportHistory: [],
      status: 'Pending',
      feedbackNotes: '',
      statusTimestamp: null,
    };
    setProjects(prev => [...prev, newProject]);
    setActiveProjectId(newProject.id);
  };

  const handleDuplicateProject = (id: string) => {
    const projectToDuplicate = projects.find(p => p.id === id);
    if (!projectToDuplicate) return;
    const newProject: Project = {
        ...projectToDuplicate,
        id: new Date().toISOString(),
        name: `${projectToDuplicate.name} (Copy)`,
    };
    setProjects(prev => [...prev, newProject]);
    setActiveProjectId(newProject.id);
    toast({ title: 'Project Duplicated!', description: `Switched to "${newProject.name}".`});
  };

  const handleRenameProject = (id: string, newName: string) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, name: newName } : p));
    toast({ title: 'Project Renamed!' });
  };
  
  const handleDeleteProject = (id: string) => {
    if (projects.length === 1) {
        toast({ variant: 'destructive', title: 'Cannot Delete', description: 'You must have at least one project.' });
        return;
    }
    const projectToDelete = projects.find(p => p.id === id);
    if (!projectToDelete) return;
    
    setProjects(prev => prev.filter(p => p.id !== id));
    if (activeProjectId === id) {
        setActiveProjectId(projects.find(p => p.id !== id)?.id || null);
    }
    toast({ variant: 'destructive', title: 'Project Deleted!', description: `"${projectToDelete.name}" was deleted.` });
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


  useEffect(() => {
    if (activeBrandKitId) {
        const activeKit = brandKits.find(kit => kit.id === activeBrandKitId);
        if (activeKit) {
            updateCharacter({ clothingColor: activeKit.primaryColor });
            updateSettings(prevSettings => ({
                ...prevSettings,
                brandOverlay: { ...prevSettings.brandOverlay, name: activeKit.name, logo: activeKit.logo },
                subtitleStyle: activeKit.subtitleStyle,
                watermark: activeKit.watermarkText,
            }));
            toast({ title: 'Brand Kit Applied!', description: `"${activeKit.name}" is now active.`});
        }
    } else {
        // Revert to defaults when no kit is active
        updateCharacter({ clothingColor: initialCharacter.clothingColor });
        updateSettings(prevSettings => ({
            ...prevSettings,
            brandOverlay: { ...initialSettings.brandOverlay, name: initialSettings.brandOverlay.name, logo: initialSettings.brandOverlay.logo },
            subtitleStyle: initialSettings.subtitleStyle,
            watermark: initialSettings.watermark,
        }));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeBrandKitId]);

  const handleSaveTemplate = () => {
    const newTemplate: AdTemplate = {
      id: new Date().toISOString(),
      name: `Template ${templates.length + 1}`,
      character: { ...character },
      settings: { ...settings },
    };
    setTemplates(prev => [...prev, newTemplate]);
    setActiveTemplateId(newTemplate.id);
    toast({ title: 'Template Saved!', description: `"${newTemplate.name}" has been saved.` });
  };

  const handleLoadTemplate = (template: AdTemplate) => {
    setCharacter(template.character);
    setSettings(template.settings);
    setActiveTemplateId(template.id);
    toast({ title: 'Template Loaded!', description: `"${template.name}" has been loaded.` });
  };

  const handleDeleteTemplate = (templateId: string) => {
    setTemplates(prev => prev.filter(t => t.id !== templateId));
    if (activeTemplateId === templateId) {
        setActiveTemplateId(null);
    }
    toast({ variant: 'destructive', title: 'Template Deleted!' });
  };

  const handleStartRename = (template: AdTemplate) => {
    setEditingTemplateId(template.id);
    setEditingTemplateName(template.name);
  };

  const handleConfirmRename = (templateId: string) => {
    setTemplates(prev => prev.map(t => t.id === templateId ? { ...t, name: editingTemplateName } : t));
    setEditingTemplateId(null);
    setEditingTemplateName('');
    toast({ title: 'Template Renamed!' });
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
    toast({ title: 'Export Added to History', description: 'Your export has been logged in the project history.' });
  };

  const handleRestoreVersion = (record: ExportRecord) => {
    setCharacter(record.character);
    setSettings(record.settings);
    toast({ title: 'Version Restored', description: `Restored to V${record.version} from project history.` });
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
    toast({ title: 'Project Duplicated from History!', description: `Switched to new project "${newProject.name}".` });
  };
  
  const activeProject = projects.find(p => p.id === activeProjectId);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-4">
        <ProjectManager
          projects={projects}
          activeProjectId={activeProjectId}
          onSelectProject={setActiveProjectId}
          onNewProject={handleNewProject}
          onDuplicateProject={handleDuplicateProject}
          onRenameProject={handleRenameProject}
          onDeleteProject={handleDeleteProject}
        />
        <Accordion type="multiple" defaultValue={["body", "face"]} className="w-full">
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
        />
         <Card>
            <CardHeader>
                <CardTitle>My Templates</CardTitle>
            </CardHeader>
            <CardContent>
                {templates.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No templates saved yet. Save your current configuration as a new template!</p>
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
                    </div>
                )}
            </CardContent>
        </Card>
        <ExportHistoryManager
            history={projects.find(p => p.id === activeProjectId)?.exportHistory || []}
            onRestore={handleRestoreVersion}
            onDuplicate={handleDuplicateFromHistory}
        />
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
        />
      </div>
    </div>
  );
}
