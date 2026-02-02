
"use client";

import { useState, useEffect, useRef } from 'react';
import { useAppData } from '../_context/app-context';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { IllustratedModel } from '@/components/character-builder/illustrated-model';
import { Loader2, Video, Sparkles, Lock } from 'lucide-react';
import { FormDescription } from '@/components/ui/form';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Textarea } from '@/components/ui/textarea';

export function HybridAdForm({ userTier }: { userTier: 'free' | 'pro' | 'premium' }) {
  const { 
    projects, 
    activeProjectId, 
    setActiveProjectId,
    isLoading: isAppLoading,
  } = useAppData();
  const activeProject = projects.find(p => p.id === activeProjectId);
  const character = activeProject?.character;

  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);

  const [influencerPosition, setInfluencerPosition] = useState('bottom-right');
  const [influencerSize, setInfluencerSize] = useState(30);
  const [influencerBgOpacity, setInfluencerBgOpacity] = useState(0);
  const [isTalking, setIsTalking] = useState(false);
  const [isInfluencerVisible, setIsInfluencerVisible] = useState(true);

  const [lockedDuration, setLockedDuration] = useState<number | null>(null);
  const [script, setScript] = useState<string>('');
  const [cta, setCta] = useState<string>('');
  const [currentSubtitle, setCurrentSubtitle] = useState('');
  const subtitleIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const [aspectRatio, setAspectRatio] = useState<'9:16' | '1:1' | '16:9'>('9:16');
  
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
      const setupJSON = localStorage.getItem('virtubrand_hybrid_ad_setup');
      if (setupJSON && projects.length > 0) {
        const setupData = JSON.parse(setupJSON);
        const { storyboard, projectId } = setupData;
        const project = projects.find(p => p.id === projectId);
        
        if (project && storyboard) {
          setActiveProjectId(projectId);
          const fullScript = storyboard.sections.map((s: any) => s.description).join(' ');
          setScript(fullScript);
          setCta(storyboard.cta);
          setLockedDuration(storyboard.totalDuration);
          setIsTalking(true);
          toast({ title: 'Storyboard Loaded', description: 'Your ad structure has been applied.' });
        }
      }
    } catch (error) {
      console.error('Failed to load storyboard data', error);
      toast({ variant: 'destructive', title: 'Could not load storyboard' });
    } finally {
      localStorage.removeItem('virtubrand_hybrid_ad_setup');
    }
  }, [projects, setActiveProjectId, toast]);

  useEffect(() => {
    if (subtitleIntervalRef.current) {
      clearInterval(subtitleIntervalRef.current);
    }
    if (isTalking && script.trim()) {
      const talkDuration = (lockedDuration || 15) * 1000;
      const words = script.trim().split(/\s+/);
      const wordsPerSubtitle = 5;
      const subtitleChunks: string[] = [];
      for (let i = 0; i < words.length; i += wordsPerSubtitle) {
        subtitleChunks.push(words.slice(i, i + wordsPerSubtitle).join(' '));
      }
      if (subtitleChunks.length === 0) return;

      let currentChunkIndex = 0;
      const subtitleDuration = talkDuration / subtitleChunks.length;
      
      setCurrentSubtitle(subtitleChunks[0]);

      subtitleIntervalRef.current = setInterval(() => {
        currentChunkIndex++;
        if (currentChunkIndex < subtitleChunks.length) {
          setCurrentSubtitle(subtitleChunks[currentChunkIndex]);
        } else {
          if (subtitleIntervalRef.current) clearInterval(subtitleIntervalRef.current);
          setCurrentSubtitle('');
          setIsTalking(false);
        }
      }, subtitleDuration);
    } else {
      setCurrentSubtitle('');
    }
    return () => {
      if (subtitleIntervalRef.current) clearInterval(subtitleIntervalRef.current);
    };
  }, [isTalking, script, lockedDuration]);

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('video/')) {
      if (videoSrc) URL.revokeObjectURL(videoSrc);
      setVideoSrc(URL.createObjectURL(file));
      setCurrentTime(0);
    } else {
        toast({ variant: 'destructive', title: 'Invalid File', description: 'Please upload a valid video file.'})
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

  if (isAppLoading) return <Loader2 className="animate-spin" />;
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>AI Presenter Settings</CardTitle>
            <CardDescription>Upload your video and configure your AI influencer overlay.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
                <Label htmlFor="video-upload">Background Video</Label>
                <Input 
                    id="video-upload" 
                    type="file" 
                    accept="video/*" 
                    onChange={handleVideoUpload} 
                    disabled={userTier !== 'premium'}
                />
                {userTier !== 'premium' ? (
                    <FormDescription className="text-primary">
                        Uploading your own video footage is a Premium feature.
                    </FormDescription>
                ) : (
                    <FormDescription>Upload your real-world footage to serve as the background.</FormDescription>
                )}
            </div>
            
            <div className="space-y-2">
                <Label>Select AI Influencer</Label>
                <CardDescription className="!mt-0">Choose a character you've already created.</CardDescription>
                {projects.length > 0 ? (
                    <Select value={activeProjectId || ''} onValueChange={setActiveProjectId}>
                        <SelectTrigger className="mt-2"><SelectValue placeholder="Select a project..." /></SelectTrigger>
                        <SelectContent>
                            {projects.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                        </SelectContent>
                    </Select>
                ) : (
                     <Alert className="mt-2">
                        <AlertTitle>No Influencers Found</AlertTitle>
                        <AlertDescription>
                            You need to create a character first. Go to the <Link href="/character-builder" className="font-bold underline text-primary">Character Builder</Link> to get started.
                        </AlertDescription>
                    </Alert>
                )}
                 {character && (
                    <div className="mt-4 flex items-center gap-4 rounded-lg border p-3 bg-muted">
                        <div className="h-16 w-16 rounded-full overflow-hidden bg-background shadow-inner border">
                            <IllustratedModel 
                                {...character} animationState="idle" expressionState={'neutral'}
                                pose="front" cameraView="upper" background="transparent" isCaptureMode={true}
                            />
                        </div>
                        <div>
                          <p className="font-semibold">{activeProject?.name}</p>
                          <Badge variant="secondary">Selected Influencer</Badge>
                        </div>
                    </div>
                )}
            </div>

            {script && (
                <div className="space-y-2">
                    <Label>Generated Script</Label>
                    <Textarea value={script} readOnly rows={4} className="bg-muted" />
                    <FormDescription>This script was generated from your prompt.</FormDescription>
                </div>
            )}

            <div className="space-y-2">
              <Label>Quick Presets</Label>
              <CardDescription className="!mt-0">Apply a preset to get started quickly.</CardDescription>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 pt-2">
                  {presets.map(preset => (
                      <Button key={preset.name} variant="outline" onClick={() => applyPreset(preset)} disabled={!character || userTier !== 'premium'}>
                          {userTier !== 'premium' && <Lock className="h-4 w-4 mr-2" />}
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
                    <Label htmlFor="influencer-visible">Show Presenter</Label>
                </div>
                <FormDescription className="pl-8">Toggle the visibility of the AI presenter overlay.</FormDescription>
            </div>
            <div className="space-y-2">
                <Label>Presenter Position</Label>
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
                 <FormDescription>Where the presenter appears on screen.</FormDescription>
            </div>
             <div className="space-y-2">
              <Label>Presenter Size: {influencerSize}%</Label>
              <Slider value={[influencerSize]} onValueChange={([val]) => setInfluencerSize(val)} min={10} max={80} step={1}/>
               <FormDescription>How large the presenter overlay is, as a percentage of the video width.</FormDescription>
            </div>
            <div className="space-y-2">
              <Label>Background Opacity: {Math.round(influencerBgOpacity * 100)}%</Label>
              <Slider value={[influencerBgOpacity]} onValueChange={([val]) => setInfluencerBgOpacity(val)} min={0} max={1} step={0.1}/>
               <FormDescription>Controls the visibility of the presenter's background frame. 0% is fully transparent.</FormDescription>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                  <Switch id="talking-anim" checked={isTalking} onCheckedChange={setIsTalking} disabled={!script} />
                  <Label htmlFor="talking-anim">Talking Animation</Label>
              </div>
              <FormDescription className="pl-8">Simulates a talking motion based on the generated script.</FormDescription>
            </div>
          </CardContent>
          <CardFooter className="flex-col items-start gap-2">
            <Button size="lg" disabled={userTier !== 'premium' || !videoSrc}>
                <Sparkles className="mr-2"/> Generate Hybrid Ad
            </Button>
            {userTier !== 'premium' ? (
                <CardDescription className="text-xs text-destructive">
                    Using your own video footage in Hybrid Ads is a Premium feature. 
                    <Link href="/pricing" className="underline font-bold ml-1">Upgrade to Premium</Link>
                </CardDescription>
            ) : (
                <CardDescription className="text-xs">Note: This is a UI demonstration. Full video composition is not implemented.</CardDescription>
            )}
          </CardFooter>
        </Card>
      </div>
      <Card>
        <CardHeader><CardTitle>Live Preview</CardTitle></CardHeader>
        <CardContent>
            <div className={cn("bg-muted rounded-lg flex items-center justify-center relative overflow-hidden", {
                'aspect-[9/16]': aspectRatio === '9:16',
                'aspect-square': aspectRatio === '1:1',
                'aspect-[16/9]': aspectRatio === '16:9',
            })}>
                {videoSrc ? (
                    <video 
                        ref={videoRef} src={videoSrc} controls muted className="w-full h-full object-cover" 
                        onTimeUpdate={e => setCurrentTime(e.currentTarget.currentTime)}
                        onPlay={() => videoRef.current?.paused && videoRef.current.play()}
                    />
                ) : (
                    <div className="text-center text-muted-foreground p-4">
                        <Video className="mx-auto h-12 w-12" />
                        <p className="mt-2 font-semibold">Upload Your Footage</p>
                        <p className="text-xs">
                            {userTier !== 'premium' 
                                ? 'Upgrade to Premium to use your own videos.' 
                                : 'Your video will appear here for preview.'
                            }
                        </p>
                    </div>
                )}
                {character && videoSrc && isInfluencerVisible && influencerPosition !== 'intro' && (
                    <div className={`absolute ${getPositionClasses()}`}
                        style={{ width: `${influencerSize}%`, height: 'auto', backgroundColor: `rgba(100, 100, 100, ${influencerBgOpacity})`, borderRadius: '8px', overflow: 'hidden' }}>
                        <div style={{aspectRatio: '1/1'}}>
                            <IllustratedModel {...character} animationState="idle" expressionState={isTalking ? 'talking' : 'neutral'}
                                pose="front" cameraView="upper" background="transparent" isCaptureMode={false}/>
                        </div>
                    </div>
                )}
                 {character && videoSrc && isInfluencerVisible && influencerPosition === 'intro' && currentTime < 5 && (
                    <div className={`absolute inset-0 flex items-center justify-center`} style={{ backgroundColor: `rgba(0, 0, 0, ${influencerBgOpacity + 0.2})` }}>
                         <div style={{width: `${influencerSize}%`}}>
                            <IllustratedModel {...character} animationState="idle" expressionState={isTalking ? 'talking' : 'neutral'}
                                pose="front" cameraView="upper" background="transparent" isCaptureMode={false}/>
                        </div>
                    </div>
                 )}
                 {cta && (
                    <div className="absolute top-4 right-4 z-20"><Badge>{cta}</Badge></div>
                 )}
                 {currentSubtitle && (
                    <div className="absolute bottom-12 left-4 right-4 z-20 text-center">
                        <p className="inline-block font-semibold bg-black/50 px-3 py-1 rounded-md text-white">
                            {currentSubtitle}
                        </p>
                    </div>
                 )}
            </div>
            {lockedDuration && (
                <Alert className="mt-4">
                    <AlertTitle>Storyboard Active</AlertTitle>
                    <AlertDescription>Duration locked to {lockedDuration}s. To change, start a new storyboard.</AlertDescription>
                </Alert>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
