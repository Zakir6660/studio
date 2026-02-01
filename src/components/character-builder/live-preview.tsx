"use client";

import { Character } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Button } from "../ui/button";
import { Play } from "lucide-react";

type IllustratedModelProps = Pick<Character, 'height' | 'weight' | 'bodyType' | 'skinTone'>;

const IllustratedModel = ({ height, weight, bodyType, skinTone }: IllustratedModelProps) => {
  // Normalize values to a 0-1 range
  const heightFactor = (height - 140) / (220 - 140);
  const weightFactor = (weight - 40) / (150 - 40);

  // Get a multiplier from body type
  let bodyTypeMultiplier = 1;
  switch (bodyType) {
    case 'Slim':
      bodyTypeMultiplier = 0.8;
      break;
    case 'Athletic':
      bodyTypeMultiplier = 1.0;
      break;
    case 'Heavy':
      bodyTypeMultiplier = 1.2;
      break;
    case 'Bulky':
      bodyTypeMultiplier = 1.3;
      break;
  }
  
  // Define base dimensions
  const totalHeight = 200 + heightFactor * 100;
  const torsoWidth = (40 + weightFactor * 40) * bodyTypeMultiplier;
  
  const headRadius = 25;
  const neckHeight = 10;
  const neckWidth = 15;
  const torsoHeight = totalHeight * 0.4;
  const legHeight = totalHeight * 0.5;
  const legWidth = torsoWidth * 0.4;
  const armHeight = torsoHeight * 0.8;
  const armWidth = torsoWidth * 0.25;

  const svgHeight = totalHeight + headRadius * 2 + 20;
  const svgWidth = torsoWidth + armWidth * 2 + 40; // a bit more padding
  const centerX = svgWidth / 2;

  const headY = 10 + headRadius;
  const neckY = headY + headRadius;
  const torsoY = neckY + neckHeight;
  const legsY = torsoY + torsoHeight;

  return (
    <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} width="100%" height="100%" preserveAspectRatio="xMidYMax meet">
      <g fill={skinTone} stroke="#333333" strokeWidth="1">
        {/* Head */}
        <circle cx={centerX} cy={headY} r={headRadius} />
        {/* Neck */}
        <rect x={centerX - neckWidth/2} y={neckY} width={neckWidth} height={neckHeight} />
        {/* Torso */}
        <rect x={centerX - torsoWidth/2} y={torsoY} width={torsoWidth} height={torsoHeight} rx="10" />
        {/* Legs */}
        <rect x={centerX - torsoWidth/2 + 5} y={legsY} width={legWidth} height={legHeight} rx="5" />
        <rect x={centerX + torsoWidth/2 - legWidth - 5} y={legsY} width={legWidth} height={legHeight} rx="5" />
        {/* Arms */}
        <rect x={centerX - torsoWidth/2 - armWidth - 5} y={torsoY + 10} width={armWidth} height={armHeight} rx="5" />
        <rect x={centerX + torsoWidth/2 + 5} y={torsoY + 10} width={armWidth} height={armHeight} rx="5" />
      </g>
    </svg>
  );
};


type LivePreviewProps = {
  character: Character;
};

export function LivePreview({ character }: LivePreviewProps) {

  return (
    <Card className="sticky top-20">
      <CardHeader>
        <CardTitle>Live Character Preview</CardTitle>
        <CardDescription>
         This is a real-time preview of your character. Changes to body, face, and skin will be reflected here instantly.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="aspect-square relative flex items-center justify-center overflow-hidden rounded-lg mb-4 bg-muted p-4">
           <IllustratedModel 
            height={character.height} 
            weight={character.weight} 
            bodyType={character.bodyType}
            skinTone={character.skinTone}
          />
        </div>
        <div className="flex gap-2">
            <Button variant="secondary" className="w-full">
                Idle
            </Button>
             <Button variant="secondary" className="w-full">
                Walk
            </Button>
             <Button variant="default" className="w-full">
                <Play className="mr-2 h-4 w-4" /> Preview
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
