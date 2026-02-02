
"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect, useRef, Suspense } from "react";
import type { Character, LivePreviewSettings, Project } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Loader2, CheckCircle, AlertCircle, Clock } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from 'date-fns';
import { IllustratedModel } from "@/components/character-builder/illustrated-model";


function PreviewPageClient() {
  const searchParams = useSearchParams();
  const [character, setCharacter] = useState<Character | null>(null);
  const [settings, setSettings] = useState<LivePreviewSettings | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [userTier, setUserTier] = useState<'free' | 'pro' | 'premium'>('free');

  const [feedbackData, setFeedbackData] = useState<{
    status: Project['status'];
    feedbackNotes: string;
    statusTimestamp: string | null;
  } | null>(null);

  const [isTalking, setIsTalking] = useState(false);
  const [subtitle, setSubtitle] = useState('');
  const talkingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const subtitleIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const data = searchParams.get("data");
    if (data) {
      try {
        const decodedString = decodeURIComponent(atob(data));
        const parsedData = JSON.parse(decodedString);
        if (parsedData.character && parsedData.settings) {
          setCharacter(parsedData.character);
          setSettings(parsedData.settings);
           if (parsedData.status) {
            setFeedbackData({
              status: parsedData.status,
              feedbackNotes: parsedData.feedbackNotes,
              statusTimestamp: parsedData.statusTimestamp,
            });
          }
          if (parsedData.userTier) {
            setUserTier(parsedData.userTier);
          }
        } else {
          throw new Error("Invalid data structure in URL");
        }
      } catch (e) {
        console.error("Failed to parse preview data:", e);
        setError("Oops! We couldn't load this preview. The link might be invalid or expired.");
      }
    } else {
        setError("No preview data found. Please check the link and try again.");
    }
  }, [searchParams]);

  useEffect(() => {
    if (settings && character && settings.script.trim() && settings.expressionState === 'talking') {
      const words = settings.script.trim().split(/\s+/);
      const wordCount = words.length;
      const talkDuration = Math.max(1000, wordCount * 400); // ~0.4s per word
      const wordsPerSubtitle = 5;
      const subtitleChunks: string[] = [];
      for (let i = 0; i < words.length; i += wordsPerSubtitle) {
          subtitleChunks.push(words.slice(i, i + wordsPerSubtitle).join(' '));
      }

      let currentChunkIndex = 0;
      const subtitleDuration = talkDuration / subtitleChunks.length;

      setIsTalking(true);
      setSubtitle(subtitleChunks[0]);

      if (subtitleChunks.length > 1) {
        subtitleIntervalRef.current = setInterval(() => {
            currentChunkIndex++;
            if (currentChunkIndex < subtitleChunks.length) {
                setSubtitle(subtitleChunks[currentChunkIndex]);
            }
        }, subtitleDuration);
      }

      talkingTimeoutRef.current = setTimeout(() => {
        setIsTalking(false);
        if (subtitleIntervalRef.current) {
          clearInterval(subtitleIntervalRef.current);
        }
        setSubtitle('');
      }, talkDuration);

      return () => {
        if (talkingTimeoutRef.current) clearTimeout(talkingTimeoutRef.current);
        if (subtitleIntervalRef.current) clearInterval(subtitleIntervalRef.current);
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settings, character]);

  if (error) {
    return <div className="flex items-center justify-center h-screen bg-background text-destructive p-8 text-center">{error}</div>;
  }

  if (!character || !settings) {
    return (
      <div className="flex items-center justify-center h-screen bg-background text-foreground">
        <Loader2 className="h-8 w-8 animate-spin" />
        <p className="ml-4">Loading your preview...</p>
      </div>
    );
  }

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

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-muted p-4 space-y-4">
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
            {feedbackData && getStatusBadge(feedbackData.status)}
            <Badge variant="default">Client Preview Mode</Badge>
        </div>
        <div
            className={cn(
                "relative flex w-full max-w-md items-center justify-center overflow-hidden rounded-lg bg-card shadow-lg",
                {
                    'aspect-[9/16]': settings.aspectRatio === '9:16',
                    'aspect-square': settings.aspectRatio === '1:1',
                    'aspect-[16/9]': settings.aspectRatio === '16:9',
                }
            )}
        >
            <IllustratedModel
                {...character}
                animationState={settings.animationState}
                expressionState={isTalking ? 'talking' : settings.expressionState}
                pose={settings.pose}
                cameraView={settings.cameraView}
                background={settings.background}
                isCaptureMode={true} // Use capture mode for frozen state, but talking animation should still work
            />
            {settings.brandOverlay && (settings.brandOverlay.name || settings.brandOverlay.logo || settings.brandOverlay.cta) && (
            <div className="absolute top-4 left-4 z-10 text-white p-2 rounded-md bg-black/30 text-left space-y-1">
              <div className="flex items-center gap-2">
                {settings.brandOverlay.logo && <img src={settings.brandOverlay.logo} alt="Brand Logo" className="h-8 w-8 object-contain rounded" />}
                {settings.brandOverlay.name && <p className="font-bold text-lg">{settings.brandOverlay.name}</p>}
              </div>
              {settings.brandOverlay.cta && <p className="text-sm bg-primary text-primary-foreground px-2 py-1 rounded text-center">{settings.brandOverlay.cta}</p>}
            </div>
            )}
            {isTalking && subtitle && (
                <div className={cn(
                "absolute left-4 right-4 z-10 text-center",
                settings.subtitleStyle.position === 'top' ? 'top-4' : 'bottom-4'
                )}>
                    <p className={cn(
                        "inline-block font-semibold",
                        settings.subtitleStyle.size === 'small' && 'text-sm',
                        settings.subtitleStyle.size === 'medium' && 'text-lg',
                        settings.subtitleStyle.size === 'large' && 'text-xl',
                        settings.subtitleStyle.background && 'bg-black/50 px-3 py-1 rounded-md'
                    )}
                    style={{ color: settings.subtitleStyle.color }}
                    >
                        {subtitle}
                    </p>
                </div>
            )}
            {userTier === 'free' && settings.showWatermarkOnPreview && settings.watermark && (
                <div className="absolute bottom-2 right-2 z-20 opacity-70">
                    {settings.watermark.startsWith('data:image/svg+xml;base64,')
                        ? <img src={settings.watermark} alt="watermark" className="h-8 w-8 drop-shadow-[0_1px_1px_rgba(0,0,0,0.5)]" />
                        : <p className="text-xs text-white bg-black/50 px-2 py-1 rounded font-headline">{settings.watermark}</p>
                    }
                </div>
            )}
        </div>
         {feedbackData && (
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle>Feedback</CardTitle>
                    <CardDescription>
                        {feedbackData.statusTimestamp ? `Last updated: ${format(new Date(feedbackData.statusTimestamp), "MMM d, yyyy h:mm a")}` : 'No updates yet.'}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {feedbackData.feedbackNotes ? (
                        <p className="text-sm text-muted-foreground p-4 bg-background rounded-md border">{feedbackData.feedbackNotes}</p>
                    ) : (
                        <p className="text-sm text-muted-foreground text-center py-4">No feedback notes provided.</p>
                    )}
                </CardContent>
                 <CardFooter>
                    <p className="text-xs text-muted-foreground text-center w-full">To provide feedback, please contact the project owner directly.</p>
                </CardFooter>
            </Card>
        )}
    </main>
  );
}


export default function PreviewPage() {
    return (
        <Suspense fallback={
            <div className="flex items-center justify-center h-screen bg-background text-foreground">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        }>
            <PreviewPageClient />
        </Suspense>
    )
}
