
"use client";

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { Project, Character } from '@/lib/types';
import { IllustratedModel } from '@/components/character-builder/illustrated-model';
import { Loader2, Video, Sparkles } from 'lucide-react';
import { FormDescription } from '@/components/ui/form';

export function HybridAdForm() {
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [character, setCharacter] = useState<Character | null>(null);
  const [currentTime, setCurrentTime] = useState(0);

  const [influencerPosition, setInfluencerPosition] = useState('bottom-right');
  const [influencerSize, setInfluencerSize] = useState(30); // percentage of container width
  const [influencerBgTransparency, setInfluencerBgTransparency] = useState(0);
  const [isTalking, setIsTalking] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    try {
      const savedProjects = localStorage.getItem('virtubrand_projects');
      if (savedProjects) {
        const parsedProjects: Project[] = JSON.parse(savedProjects);
        if (parsedProjects.length > 0) {
          setProjects(parsedProjects);
          // Auto-select first project
          const firstProjectId = parsedProjects[0].id;
          setSelectedProjectId(firstProjectId);
          setCharacter(parsedProjects[0].character);
        }
      }
    } catch (error) {
      console.error("Failed to load projects from localStorage", error);
      toast({
        variant: "destructive",
        title: "Could not load projects",
      });
    } finally {
        setIsLoading(false);
    }
  }, [toast]);

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('video/')) {
      if (videoSrc) {
        URL.revokeObjectURL(videoSrc);
      }
      setVideoSrc(URL.createObjectURL(file));
      setCurrentTime(0);
    } else {
        toast({ variant: 'destructive', title: 'Invalid File', description: 'Please upload a valid video file.'})
    }
  };

  const handleProjectChange = (projectId: string) => {
    const project = projects.find(p => p.id === projectId);
    if (project) {
        setSelectedProjectId(projectId);
        setCharacter(project.character);
    }
  };

  const getPositionClasses = () => {
    switch(influencerPosition) {
        case 'top-left': return 'top-4 left-4';
        case 'top-right': return 'top-4 right-4';
        case 'bottom-left': return 'bottom-4 left-4';
        case 'bottom-right': return 'bottom-4 right-4';
        default: return 'bottom-4 right-4';
    }
  };
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Hybrid Ad Settings</CardTitle>
            <CardDescription>Upload your video and configure your AI influencer overlay.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
                <Label htmlFor="video-upload">Background Video</Label>
                <Input id="video-upload" type="file" accept="video/*" onChange={handleVideoUpload} />
                <FormDescription>Upload your real-world footage.</FormDescription>
            </div>
            
            <div className="space-y-2">
                <Label>Select AI Influencer</Label>
                {isLoading ? <Loader2 className="animate-spin" /> : (
                <Select value={selectedProjectId || ''} onValueChange={handleProjectChange} disabled={projects.length === 0}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a character from a project..." />
                    </SelectTrigger>
                    <SelectContent>
                        {projects.length > 0 ? projects.map(p => (
                            <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                        )) : <SelectItem value="none" disabled>No projects found. Create one in the Character Builder.</SelectItem>}
                    </SelectContent>
                </Select>
                )}
            </div>

            <div className="space-y-2">
                <Label>Influencer Position</Label>
                <Select value={influencerPosition} onValueChange={setInfluencerPosition}>
                    <SelectTrigger><SelectValue/></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="bottom-right">Bottom Right</SelectItem>
                        <SelectItem value="bottom-left">Bottom Left</SelectItem>
                        <SelectItem value="top-right">Top Right</SelectItem>
                        <SelectItem value="top-left">Top Left</SelectItem>
                        <SelectItem value="intro">Intro Only (5s)</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            
             <div className="space-y-2">
              <Label>Influencer Size: {influencerSize}%</Label>
              <Slider value={[influencerSize]} onValueChange={([val]) => setInfluencerSize(val)} min={10} max={80} step={1}/>
            </div>
            
            <div className="space-y-2">
              <Label>Background Transparency: {Math.round((1 - influencerBgTransparency) * 100)}%</Label>
              <Slider value={[influencerBgTransparency]} onValueChange={([val]) => setInfluencerBgTransparency(val)} min={0} max={1} step={0.1}/>
            </div>
            
            <div className="flex items-center space-x-2">
                <Switch id="talking-anim" checked={isTalking} onCheckedChange={setIsTalking}/>
                <Label htmlFor="talking-anim">Talking Animation</Label>
            </div>

          </CardContent>
          <CardFooter className="flex-col items-start gap-2">
            <Button size="lg" disabled><Sparkles className="mr-2"/> Generate Hybrid Ad</Button>
            <CardDescription className="text-xs">Note: This is a UI demonstration. Full video composition is not implemented.</CardDescription>
          </CardFooter>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Live Preview</CardTitle></CardHeader>
        <CardContent>
            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center relative overflow-hidden">
                {videoSrc ? (
                    <video 
                        ref={videoRef} 
                        src={videoSrc} 
                        controls 
                        className="w-full h-full object-cover" 
                        onTimeUpdate={e => setCurrentTime(e.currentTarget.currentTime)}
                        onPlay={() => videoRef.current?.paused && videoRef.current.play()}
                    />
                ) : (
                    <div className="text-center text-muted-foreground p-4">
                        <Video className="mx-auto h-12 w-12" />
                        <p>Your video will play here</p>
                    </div>
                )}

                {character && videoSrc && influencerPosition !== 'intro' && (
                    <div 
                        className={`absolute ${getPositionClasses()}`}
                        style={{ 
                            width: `${influencerSize}%`, 
                            height: 'auto', 
                            backgroundColor: `rgba(100, 100, 100, ${influencerBgTransparency})`,
                            borderRadius: '8px',
                            overflow: 'hidden'
                        }}
                    >
                        <div style={{aspectRatio: '1/1'}}>
                            <IllustratedModel 
                                {...character}
                                animationState="idle"
                                expressionState={isTalking ? 'talking' : 'neutral'}
                                pose="front"
                                cameraView="upper"
                                background="transparent"
                                isCaptureMode={false}
                            />
                        </div>
                    </div>
                )}
                 {character && videoSrc && influencerPosition === 'intro' && currentTime < 5 && (
                    <div 
                        className={`absolute inset-0 flex items-center justify-center`}
                        style={{ backgroundColor: `rgba(0, 0, 0, ${influencerBgTransparency + 0.2})` }}
                    >
                         <div style={{width: `${influencerSize}%`}}>
                            <IllustratedModel 
                                {...character}
                                animationState="idle"
                                expressionState={isTalking ? 'talking' : 'neutral'}
                                pose="front"
                                cameraView="upper"
                                background="transparent"
                                isCaptureMode={false}
                            />
                        </div>
                    </div>
                 )}
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
