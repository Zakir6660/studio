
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
import { Loader2, Video, Sparkles, Lock } from 'lucide-react';
import { FormDescription } from '@/components/ui/form';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';

export function HybridAdForm({ userTier }: { userTier: 'free' | 'pro' | 'premium' }) {
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [character, setCharacter] = useState<Character | null>(null);
  const [currentTime, setCurrentTime] = useState(0);

  const [influencerPosition, setInfluencerPosition] = useState('bottom-right');
  const [influencerSize, setInfluencerSize] = useState(30); // percentage of container width
  const [influencerBgOpacity, setInfluencerBgOpacity] = useState(0);
  const [isTalking, setIsTalking] = useState(false);
  const [isInfluencerVisible, setIsInfluencerVisible] = useState(true);

  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);

  const presets = [
    { name: "Shop Promo", settings: { position: 'bottom-right', size: 25, talking: true, visible: true, opacity: 0.2 } },
    { name: "Product Explainer", settings: { position: 'bottom-left', size: 35, talking: true, visible: true, opacity: 0 } },
    { name: "Offer Announcement", settings: { position: 'intro', size: 50, talking: true, visible: true, opacity: 0.5 } },
    { name: "Silent Showcase", settings: { position: 'bottom-right', size: 30, talking: false, visible: false, opacity: 0 } },
  ];

  const applyPreset = (preset: typeof presets[0]) => {
    if (userTier !== 'premium') {
        toast({
            variant: 'destructive',
            title: 'Premium Feature',
            description: 'Quick presets are available on the Premium plan.'
        });
        return;
    }
    setInfluencerPosition(preset.settings.position);
    setInfluencerSize(preset.settings.size);
    setIsTalking(preset.settings.talking);
    setIsInfluencerVisible(preset.settings.visible);
    setInfluencerBgOpacity(preset.settings.opacity);
    toast({ title: 'Preset Applied', description: `"${preset.name}" settings have been applied.` });
  };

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
                <FormDescription>Upload your real-world footage to serve as the background.</FormDescription>
            </div>
            
            <div className="space-y-2">
                <Label>Select AI Influencer</Label>
                <CardDescription className="!mt-0">Choose a character you've already created.</CardDescription>
                {isLoading ? <Loader2 className="animate-spin mt-2" /> : (
                    projects.length > 0 ? (
                        <Select value={selectedProjectId || ''} onValueChange={handleProjectChange}>
                            <SelectTrigger className="mt-2">
                                <SelectValue placeholder="Select a character from a project..." />
                            </SelectTrigger>
                            <SelectContent>
                                {projects.map(p => (
                                    <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    ) : (
                         <Alert className="mt-2">
                            <AlertTitle>No Influencers Found</AlertTitle>
                            <AlertDescription>
                                You need to create a character first. Go to the <Link href="/character-builder" className="font-bold underline text-primary">Character Builder</Link> to get started.
                            </AlertDescription>
                        </Alert>
                    )
                )}
                 {character && (
                    <div className="mt-4 flex items-center gap-4 rounded-lg border p-3 bg-muted">
                        <div className="h-16 w-16 rounded-full overflow-hidden bg-background shadow-inner border">
                            <IllustratedModel 
                                {...character}
                                animationState="idle"
                                expressionState={'neutral'}
                                pose="front"
                                cameraView="upper"
                                background="transparent"
                                isCaptureMode={true}
                            />
                        </div>
                        <div>
                          <p className="font-semibold">{projects.find(p => p.id === selectedProjectId)?.name}</p>
                          <Badge variant="secondary">Selected Influencer</Badge>
                        </div>
                    </div>
                )}
            </div>

            <div className="space-y-2">
              <Label>Quick Presets</Label>
              <CardDescription className="!mt-0">Apply a preset to get started quickly.</CardDescription>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 pt-2">
                  {presets.map(preset => (
                      <Button key={preset.name} variant="outline" onClick={() => applyPreset(preset)} disabled={!character || userTier !== 'premium'}>
                          {userTier !== 'premium' && <Lock className="mr-2" />}
                          {preset.name}
                      </Button>
                  ))}
              </div>
                {userTier !== 'premium' && (
                    <CardDescription className="!mt-2 text-xs text-primary text-center">Quick presets are a Premium feature.</CardDescription>
                )}
            </div>

            <div className="space-y-2">
                <div className="flex items-center space-x-2">
                    <Switch id="influencer-visible" checked={isInfluencerVisible} onCheckedChange={setIsInfluencerVisible}/>
                    <Label htmlFor="influencer-visible">Show Influencer</Label>
                </div>
                <FormDescription className="pl-8">Toggle the visibility of the AI influencer overlay.</FormDescription>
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
                 <FormDescription>Where the influencer appears on screen.</FormDescription>
            </div>
            
             <div className="space-y-2">
              <Label>Influencer Size: {influencerSize}%</Label>
              <Slider value={[influencerSize]} onValueChange={([val]) => setInfluencerSize(val)} min={10} max={80} step={1}/>
               <FormDescription>How large the influencer overlay is, as a percentage of the video width.</FormDescription>
            </div>
            
            <div className="space-y-2">
              <Label>Background Opacity: {Math.round(influencerBgOpacity * 100)}%</Label>
              <Slider value={[influencerBgOpacity]} onValueChange={([val]) => setInfluencerBgOpacity(val)} min={0} max={1} step={0.1}/>
               <FormDescription>Controls the visibility of the influencer's background frame. 0% is fully transparent.</FormDescription>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                  <Switch id="talking-anim" checked={isTalking} onCheckedChange={setIsTalking}/>
                  <Label htmlFor="talking-anim">Talking Animation</Label>
              </div>
              <FormDescription className="pl-8">Simulates a talking motion. An actual voice-over can be added later.</FormDescription>
            </div>

          </CardContent>
          <CardFooter className="flex-col items-start gap-2">
            <Button size="lg" disabled={userTier === 'free'}><Sparkles className="mr-2"/> Generate Hybrid Ad</Button>
            {userTier === 'free' ? (
                <CardDescription className="text-xs text-destructive">Hybrid Ads are available on Pro & Premium plans.</CardDescription>
            ) : (
                <CardDescription className="text-xs">Note: This is a UI demonstration. Full video composition is not implemented.</CardDescription>
            )}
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
                        <p className="mt-2 font-semibold">Upload Your Footage</p>
                        <p className="text-xs">Your video will appear here for preview.</p>
                    </div>
                )}

                {character && videoSrc && isInfluencerVisible && influencerPosition !== 'intro' && (
                    <div 
                        className={`absolute ${getPositionClasses()}`}
                        style={{ 
                            width: `${influencerSize}%`, 
                            height: 'auto', 
                            backgroundColor: `rgba(100, 100, 100, ${influencerBgOpacity})`,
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
                 {character && videoSrc && isInfluencerVisible && influencerPosition === 'intro' && currentTime < 5 && (
                    <div 
                        className={`absolute inset-0 flex items-center justify-center`}
                        style={{ backgroundColor: `rgba(0, 0, 0, ${influencerBgOpacity + 0.2})` }}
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
