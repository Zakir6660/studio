"use client";

import { Character } from "@/lib/types";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "../ui/card";
import { Button } from "../ui/button";
import { Camera, Play, Pause } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Label } from "../ui/label";
import { Badge } from "../ui/badge";
import { Textarea } from "../ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { cn } from "@/lib/utils";
import { Switch } from "../ui/switch";
import { Input } from "../ui/input";

type IllustratedModelProps = Pick<
  Character,
  | "height"
  | "weight"
  | "bodyType"
  | "skinTone"
  | "faceShape"
  | "jawline"
  | "chin"
  | "nose"
  | "lips"
  | "eyeColor"
  | "eyeType"
  | "hairType"
  | "hairLength"
  | "hairColor"
  | "top"
  | "bottom"
  | "clothingColor"
  | "showLogo"
> & {
  animationState: "idle" | "walk";
  expressionState: "neutral" | "smile" | "serious" | "talking";
  pose: "front" | "left" | "right";
  cameraView: "full" | "upper";
  background: "plain-light" | "plain-dark" | "studio" | "indoor" | "outdoor";
  isCaptureMode: boolean;
};

const IllustratedModel = ({
  height,
  weight,
  bodyType,
  skinTone,
  faceShape,
  jawline,
  chin,
  nose,
  lips,
  eyeColor,
  eyeType,
  hairType,
  hairLength,
  hairColor,
  top,
  bottom,
  clothingColor,
  showLogo,
  animationState,
  expressionState,
  pose,
  cameraView,
  background,
  isCaptureMode,
}: IllustratedModelProps) => {
  // Normalize values to a 0-1 range
  const heightFactor = (height - 140) / (220 - 140);
  const weightFactor = (weight - 40) / (150 - 40);

  // Get a multiplier from body type
  let bodyTypeMultiplier = 1;
  switch (bodyType) {
    case "Slim":
      bodyTypeMultiplier = 0.8;
      break;
    case "Athletic":
      bodyTypeMultiplier = 1.0;
      break;
    case "Heavy":
      bodyTypeMultiplier = 1.2;
      break;
    case "Bulky":
      bodyTypeMultiplier = 1.3;
      break;
  }

  // Define base dimensions
  const totalHeight = 200 + heightFactor * 100;
  const torsoWidth = (40 + weightFactor * 40) * bodyTypeMultiplier;

  let headRadiusX = 25;
  let headRadiusY = 25;

  switch (faceShape) {
    case "Square":
      headRadiusX *= 1.1;
      headRadiusY *= 1.05;
      break;
    case "Round":
      headRadiusX *= 1.1;
      headRadiusY *= 1.1;
      break;
    case "Heart":
      headRadiusX *= 1.1;
      headRadiusY *= 1;
      break; // Wider at top
    case "Long":
      headRadiusX *= 0.9;
      headRadiusY *= 1.15;
      break;
    case "Oval":
    default:
      headRadiusX *= 1;
      headRadiusY *= 1.1;
  }

  const neckHeight = 10;
  const neckWidth = 15;
  const torsoHeight = totalHeight * 0.4;
  const legHeight = totalHeight * 0.5;
  const legWidth = torsoWidth * 0.4;
  const armHeight = torsoHeight * 0.8;
  const armWidth = torsoWidth * 0.25;

  const svgHeight = totalHeight + headRadiusY * 2 + 50; // increased for hair
  const svgWidth = Math.max(torsoWidth + armWidth * 2 + 40, headRadiusX * 2 + 20);
  const centerX = svgWidth / 2;

  const headY = 10 + headRadiusY + 20; // Pushed down for hair
  const neckY = headY + headRadiusY;
  const torsoY = neckY + neckHeight;
  const legsY = torsoY + torsoHeight;

  // Face attribute calculations
  let jawWidth = headRadiusX * 0.8;
  switch (jawline) {
    case "Defined":
      jawWidth = headRadiusX * 0.7;
      break;
    case "Soft":
      jawWidth = headRadiusX * 0.85;
      break;
    case "Square":
      jawWidth = headRadiusX * 0.9;
      break;
    case "Rounded":
      jawWidth = headRadiusX * 0.8;
      break;
  }

  let chinLength = 5;
  let chinPath;
  switch (chin) {
    case "Prominent":
      chinLength = 10;
      break;
    case "Recessed":
      chinLength = 2;
      break;
    case "Pointed":
      chinLength = 8;
      break;
  }

  if (chin === "Pointed") {
    chinPath = `M ${centerX - jawWidth * 0.5} ${
      headY + headRadiusY - 2
    } L ${centerX} ${
      headY + headRadiusY + chinLength
    } L ${centerX + jawWidth * 0.5} ${headY + headRadiusY - 2}`;
  } else {
    chinPath = `M ${centerX - jawWidth * 0.6} ${
      headY + headRadiusY
    } C ${centerX - jawWidth * 0.5},${
      headY + headRadiusY + chinLength
    } ${centerX + jawWidth * 0.5},${
      headY + headRadiusY + chinLength
    } ${centerX + jawWidth * 0.6},${headY + headRadiusY}`;
  }

  let noseWidth = 4;
  let noseHeight = 10;
  switch (nose) {
    case "Roman":
      noseHeight = 14;
      break;
    case "Upturned":
      noseHeight = 8;
      break;
    case "Button":
      noseWidth = 6;
      noseHeight = 6;
      break;
  }

  let lipsWidth = 20;
  let lipsHeight = 4;
  switch (lips) {
    case "Full":
      lipsHeight = 6;
      break;
    case "Thin":
      lipsHeight = 2;
      break;
    case "Bow-shaped":
      lipsWidth = 18;
      break;
    case "Wide":
      lipsWidth = 24;
      break;
  }
  const lipsY = headY + headRadiusY * 0.5;

  const eyesY = headY - headRadiusY * 0.1;
  const eyeOffsetX = headRadiusX * 0.4;

  // Hair
  let hairStyle = null;
  if (hairType !== "Bald" && hairLength !== "Shaved") {
    let lengthFactor = 1;
    if (hairLength === "Short") lengthFactor = 0.5;
    if (hairLength === "Medium") lengthFactor = 0.8;
    if (hairLength === "Long") lengthFactor = 1.2;
    if (hairLength === "Very Long") lengthFactor = 1.8;

    let hairPath;
    const hairY = headY - headRadiusY * 0.9;
    const hairColorValue = hairColor.toLowerCase();

    if (hairType === "Straight") {
      hairPath = `M${centerX - headRadiusX * 1.1} ${hairY} L${
        centerX - headRadiusX * 1.1
      } ${hairY + 30 * lengthFactor}  C ${centerX}, ${
        hairY + 30 * lengthFactor + 20
      }, ${centerX}, ${
        hairY + 30 * lengthFactor + 20
      }, ${centerX + headRadiusX * 1.1} ${
        hairY + 30 * lengthFactor
      } L${centerX + headRadiusX * 1.1} ${hairY} Q${centerX} ${
        hairY - 20
      } ${centerX - headRadiusX * 1.1} ${hairY} Z`;
    } else if (hairType === "Wavy") {
      hairPath = `M${centerX - headRadiusX * 1.1} ${hairY} C ${
        centerX - headRadiusX * 1.1
      }, ${hairY + 40 * lengthFactor}, ${centerX + headRadiusX * 1.1}, ${
        hairY + 40 * lengthFactor
      }, ${centerX + headRadiusX * 1.1}, ${hairY} Q${centerX} ${
        hairY - 25
      } ${centerX - headRadiusX * 1.1} ${hairY} Z`;
    } else {
      // Curly / Coily
      hairPath = `M ${centerX} ${headY - headRadiusY} C ${
        centerX - headRadiusX * 1.5
      }, ${headY - headRadiusY}, ${centerX - headRadiusX * 1.5}, ${
        headY + headRadiusY * lengthFactor
      }, ${centerX} ${headY + headRadiusY * lengthFactor} C ${
        centerX + headRadiusX * 1.5
      }, ${headY + headRadiusY * lengthFactor}, ${
        centerX + headRadiusX * 1.5
      }, ${headY - headRadiusY}, ${centerX} ${headY - headRadiusY} Z`;
    }

    hairStyle = (
      <path d={hairPath} fill={hairColorValue} stroke="#333" strokeWidth="1" />
    );
  }

  // Expressions
  let lipsPath;
  let lipsProps: React.SVGProps<SVGPathElement> = {
    fill: "#D68A8A",
  };

  switch (expressionState) {
    case "smile":
      lipsPath = `M ${centerX - lipsWidth / 2},${lipsY + 2} C ${
        centerX - lipsWidth / 4
      },${lipsY + lipsHeight} ${centerX + lipsWidth / 4},${
        lipsY + lipsHeight
      } ${centerX + lipsWidth / 2},${lipsY + 2}`;
      break;
    case "serious":
      lipsPath = `M ${centerX - lipsWidth / 2},${
        lipsY + lipsHeight / 2
      } H ${centerX + lipsWidth / 2}`;
      lipsProps = {
        stroke: "#A06A6A",
        strokeWidth: 1.5,
        fill: "none",
      };
      break;
    case "talking":
      lipsPath = `M ${centerX - lipsWidth / 2},${lipsY} Q ${centerX},${
        lipsY + lipsHeight
      } ${centerX + lipsWidth / 2},${lipsY} Z`;
      if (!isCaptureMode) {
        lipsProps.className = "talking-mouth";
      }
      break;
    case "neutral":
    default:
      lipsPath = `M ${centerX - lipsWidth / 2},${lipsY} Q ${centerX},${
        lipsY + lipsHeight / 2
      } ${centerX + lipsWidth / 2},${lipsY} Q ${centerX},${
        lipsY + lipsHeight / 4
      } ${centerX - lipsWidth / 2},${lipsY}`;
  }

  // Clothing rendering
  let topElement = null;
  let bottomElement = null;
  let logoElement = null;

  const clothingFill = clothingColor;
  const clothingStroke = "#222";

  // Bottoms
  if (bottom === 'Pants' || bottom === 'Jeans') {
      const pantLegWidth = legWidth + 4; // Slightly wider than legs
      bottomElement = (
          <g stroke={clothingStroke} strokeWidth="1" fill={clothingFill}>
              <rect
                  className="left-leg"
                  x={centerX - torsoWidth / 2 + 3}
                  y={legsY}
                  width={pantLegWidth}
                  height={legHeight}
                  rx="5"
              />
              <rect
                  className="right-leg"
                  x={centerX + torsoWidth / 2 - pantLegWidth - 3}
                  y={legsY}
                  width={pantLegWidth}
                  height={legHeight}
                  rx="5"
              />
          </g>
      );
  }
  
  // Tops
  if (top === 'T-Shirt') {
      const sleeveHeight = armHeight * 0.4;
      topElement = (
          <g fill={clothingFill} stroke={clothingStroke} strokeWidth="1">
              <rect // Torso part
                  className="torso"
                  x={centerX - torsoWidth / 2 - 2}
                  y={torsoY}
                  width={torsoWidth + 4}
                  height={torsoHeight}
                  rx="10"
              />
              <rect // Left Sleeve
                  className="left-arm"
                  x={centerX - torsoWidth / 2 - armWidth - 7}
                  y={torsoY + 10}
                  width={armWidth + 2}
                  height={sleeveHeight}
                  rx="5"
              />
              <rect // Right Sleeve
                  className="right-arm"
                  x={centerX + torsoWidth / 2 + 5}
                  y={torsoY + 10}
                  width={armWidth + 2}
                  height={sleeveHeight}
                  rx="5"
              />
          </g>
      );
  } else if (top === 'Shirt' || top === 'Jacket') {
      const sleeveHeight = armHeight + 5; // Long sleeves
      topElement = (
           <g fill={clothingFill} stroke={clothingStroke} strokeWidth="1">
              <rect // Torso part
                  className="torso"
                  x={centerX - torsoWidth / 2 - 2}
                  y={torsoY}
                  width={torsoWidth + 4}
                  height={torsoHeight}
                  rx="10"
              />
              <rect // Left Sleeve
                  className="left-arm"
                  x={centerX - torsoWidth / 2 - armWidth - 7}
                  y={torsoY + 10}
                  width={armWidth + 2}
                  height={sleeveHeight}
                  rx="5"
              />
              <rect // Right Sleeve
                  className="right-arm"
                  x={centerX + torsoWidth / 2 + 5}
                  y={torsoY + 10}
                  width={armWidth + 2}
                  height={sleeveHeight}
                  rx="5"
              />
              {top === 'Jacket' && <path d={`M ${centerX} ${torsoY} V ${torsoY + torsoHeight}`} stroke="#111" strokeWidth="2" />}
          </g>
      );
  }

  // Logo
  if (showLogo) {
      logoElement = (
          <text x={centerX} y={torsoY + 40} textAnchor="middle" fontSize="24" fill="#fff" fontWeight="bold" className="torso" style={{paintOrder: "stroke", stroke: "#000", strokeWidth: "2px", strokeLinejoin: "round"}}>
              V
          </text>
      );
  }

  const styles = `
    .capture-mode * {
      animation-play-state: paused !important;
    }
    .idle .torso {
        animation: idle-breath 3s ease-in-out infinite;
    }
    .walk .left-leg, .walk .right-arm {
        animation: walk-swing-1 1.5s ease-in-out infinite;
    }
    .walk .right-leg, .walk .left-arm {
        animation: walk-swing-2 1.5s ease-in-out infinite;
    }

    .torso { 
        transform-origin: center; 
        transform-box: fill-box; 
    }
    .left-leg, .right-leg, .left-arm, .right-arm {
        transform-origin: center top;
        transform-box: fill-box;
    }

    @keyframes idle-breath {
        0%, 100% { transform: scaleY(1); }
        50% { transform: scaleY(1.02); }
    }
    @keyframes walk-swing-1 {
        0%, 100% { transform: rotate(-20deg); }
        50% { transform: rotate(15deg); }
    }
    @keyframes walk-swing-2 {
        0%, 100% { transform: rotate(15deg); }
        50% { transform: rotate(-20deg); }
    }
    @keyframes talking {
        0%, 100% { transform: scaleY(0.3); }
        50% { transform: scaleY(1); }
    }
    .talking-mouth {
        transform-origin: center;
        animation: talking 0.5s ease-in-out infinite;
    }
  `;

  const viewBoxValue =
    cameraView === "upper"
      ? `0 0 ${svgWidth} ${svgHeight / 1.8}`
      : `0 0 ${svgWidth} ${svgHeight}`;

  const getPoseTransform = () => {
    const skewAmount = 10;
    if (pose === "left") {
      return `skewX(${skewAmount})`;
    }
    if (pose === "right") {
      return `skewX(-${skewAmount})`;
    }
    return "none";
  };

  const renderBackground = () => {
    switch (background) {
      case 'plain-light':
        return <rect width={svgWidth} height={svgHeight} fill="#f1f5f9" />;
      case 'plain-dark':
        return <rect width={svgWidth} height={svgHeight} fill="#1e293b" />;
      case 'studio':
        return (
          <>
            <defs>
              <radialGradient id="studioGradient">
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#94a3b8" />
              </radialGradient>
            </defs>
            <rect width={svgWidth} height={svgHeight} fill="url(#studioGradient)" />
            <ellipse cx={svgWidth / 2} cy={svgHeight - 20} rx={svgWidth / 1.5} ry="30" fill="#000000" opacity="0.1" />
          </>
        );
      case 'indoor':
        return (
          <>
            <rect width={svgWidth} height={svgHeight} fill="#bfdbfe" />
            <rect y={svgHeight * 0.7} width={svgWidth} height={svgHeight * 0.3} fill="#94a3b8" />
            <line x1="0" y1={svgHeight * 0.7} x2={svgWidth} y2={svgHeight * 0.7} stroke="#475569" strokeWidth="2" />
          </>
        );
      case 'outdoor':
        return (
          <>
            <rect width={svgWidth} height={svgHeight} fill="#7dd3fc" />
            <rect y={svgHeight * 0.75} width={svgWidth} height={svgHeight * 0.25} fill="#4ade80" />
            <circle cx={svgWidth * 0.8} cy="50" r="20" fill="#facc15" />
          </>
        );
      default:
        return <rect width={svgWidth} height={svgHeight} fill="transparent" />;
    }
  };


  return (
    <svg
      viewBox={viewBoxValue}
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMax meet"
      className={`${animationState} ${isCaptureMode ? 'capture-mode' : ''}`}
    >
      <style>{styles}</style>
      {renderBackground()}
      <g transform={getPoseTransform()} style={{ transformOrigin: `${centerX}px ${torsoY}px` }}>
        {/* Body - Drawn first, will be covered by clothes */}
        <g stroke="#333333" strokeWidth="1">
          
          <g fill={skinTone}>
            {/* Neck */}
            <rect
              x={centerX - neckWidth / 2}
              y={neckY}
              width={neckWidth}
              height={neckHeight}
            />
            {/* Torso */}
            <rect
              className="torso"
              x={centerX - torsoWidth / 2}
              y={torsoY}
              width={torsoWidth}
              height={torsoHeight}
              rx="10"
            />
            {/* Legs */}
            <rect
              className="left-leg"
              x={centerX - torsoWidth / 2 + 5}
              y={legsY}
              width={legWidth}
              height={legHeight}
              rx="5"
            />
            <rect
              className="right-leg"
              x={centerX + torsoWidth / 2 - legWidth - 5}
              y={legsY}
              width={legWidth}
              height={legHeight}
              rx="5"
            />
            {/* Arms */}
            <rect
              className="left-arm"
              x={centerX - torsoWidth / 2 - armWidth - 5}
              y={torsoY + 10}
              width={armWidth}
              height={armHeight}
              rx="5"
            />
            <rect
              className="right-arm"
              x={centerX + torsoWidth / 2 + 5}
              y={torsoY + 10}
              width={armWidth}
              height={armHeight}
              rx="5"
            />
          </g>
        </g>
        
        {/* CLOTHING */}
        {bottomElement}
        {topElement}

        {/* HAIR AND HEAD are drawn on top of clothing */}
        {hairStyle}

        {/* Head */}
        <g>
          <g stroke="#333333" strokeWidth="1">
            <ellipse
              cx={centerX}
              cy={headY}
              rx={headRadiusX}
              ry={headRadiusY}
              fill={skinTone}
            />
            <path d={chinPath} stroke={skinTone} strokeWidth="2" fill={skinTone} />
          </g>

          {/* Face Features */}
          <g fill="#333" stroke="none">
            {/* Eyes */}
            <g>
              <ellipse
                cx={centerX - eyeOffsetX}
                cy={eyesY}
                rx="4"
                ry="3"
                fill="white"
                stroke="#333"
                strokeWidth="0.5"
              />
              {eyeType === "Reptile" ? (
                <rect
                  x={centerX - eyeOffsetX - 0.5}
                  y={eyesY - 2}
                  width="1"
                  height="4"
                  fill={eyeColor.toLowerCase()}
                />
              ) : (
                <circle
                  cx={centerX - eyeOffsetX}
                  cy={eyesY}
                  r="1.5"
                  fill={eyeColor.toLowerCase()}
                />
              )}

              <ellipse
                cx={centerX + eyeOffsetX}
                cy={eyesY}
                rx="4"
                ry="3"
                fill="white"
                stroke="#333"
                strokeWidth="0.5"
              />
              {eyeType === "Reptile" ? (
                <rect
                  x={centerX + eyeOffsetX - 0.5}
                  y={eyesY - 2}
                  width="1"
                  height="4"
                  fill={eyeColor.toLowerCase()}
                />
              ) : (
                <circle
                  cx={centerX + eyeOffsetX}
                  cy={eyesY}
                  r="1.5"
                  fill={eyeColor.toLowerCase()}
                />
              )}
            </g>
            {/* Nose */}
            <path
              d={`M ${centerX} ${eyesY + 5} L ${centerX - noseWidth / 2} ${
                eyesY + 5 + noseHeight
              } L ${centerX + noseWidth / 2} ${eyesY + 5 + noseHeight}`}
              fill="none"
              stroke="#333"
              strokeWidth="1"
            />

            {/* Lips */}
            <path d={lipsPath} {...lipsProps} />
          </g>
        </g>
        {/* LOGO on top of everything */}
        {logoElement}
      </g>
    </svg>
  );
};

type LivePreviewProps = {
  character: Character;
};

export function LivePreview({ character }: LivePreviewProps) {
  const [animationState, setAnimationState] = useState<"idle" | "walk">(
    "idle"
  );
  const [expressionState, setExpressionState] = useState<
    "neutral" | "smile" | "serious" | "talking"
  >("neutral");
  const [pose, setPose] = useState<"front" | "left" | "right">("front");
  const [cameraView, setCameraView] = useState<"full" | "upper">("full");
  const [background, setBackground] = useState<"plain-light" | "plain-dark" | "studio" | "indoor" | "outdoor">('studio');
  const [isCaptureMode, setIsCaptureMode] = useState(false);
  const [script, setScript] = useState("");
  const [isTalking, setIsTalking] = useState(false);
  const talkingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  const [subtitleStyle, setSubtitleStyle] = useState({ size: 'medium' as 'small' | 'medium' | 'large', background: true });
  const [brandOverlay, setBrandOverlay] = useState({ name: '', logo: null as string | null, cta: '' });
  const [subtitle, setSubtitle] = useState('');
  const subtitleIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Cleanup timeouts on component unmount
    return () => {
      if (talkingTimeoutRef.current) {
        clearTimeout(talkingTimeoutRef.current);
      }
      if (subtitleIntervalRef.current) {
        clearInterval(subtitleIntervalRef.current);
      }
    };
  }, []);

  useEffect(() => {
    // If capture mode is enabled, stop any ongoing talking preview.
    if (isCaptureMode && isTalking) {
      if (talkingTimeoutRef.current) {
        clearTimeout(talkingTimeoutRef.current);
        talkingTimeoutRef.current = null;
      }
      setIsTalking(false);
      setExpressionState("neutral");
    }
  }, [isCaptureMode]); // isTalking is intentionally omitted

  const handleExpressionChange = (
    newExpression: "neutral" | "smile" | "serious" | "talking"
  ) => {
    // If a different expression is chosen while talking preview is active, stop it.
    if (isTalking && newExpression !== "talking") {
      if (talkingTimeoutRef.current) {
        clearTimeout(talkingTimeoutRef.current);
        talkingTimeoutRef.current = null;
      }
      if (subtitleIntervalRef.current) {
        clearInterval(subtitleIntervalRef.current);
        subtitleIntervalRef.current = null;
      }
      setIsTalking(false);
      setSubtitle('');
    }
    setExpressionState(newExpression);
  };

  const handleToggleTalking = () => {
    if (isTalking) {
      // Stop talking
      if (talkingTimeoutRef.current) {
        clearTimeout(talkingTimeoutRef.current);
        talkingTimeoutRef.current = null;
      }
      if (subtitleIntervalRef.current) {
        clearInterval(subtitleIntervalRef.current);
        subtitleIntervalRef.current = null;
      }
      setIsTalking(false);
      setExpressionState("neutral");
      setSubtitle('');
    } else if (script.trim()) {
      // Start talking
      setIsTalking(true);
      setExpressionState("talking");

      const words = script.trim().split(/\s+/);
      const wordCount = words.length;
      const talkDuration = Math.max(1000, wordCount * 400); // ~0.4s per word
      const wordsPerSubtitle = 5; // Show 5 words at a time
      const subtitleChunks: string[] = [];
      for (let i = 0; i < words.length; i += wordsPerSubtitle) {
          subtitleChunks.push(words.slice(i, i + wordsPerSubtitle).join(' '));
      }

      let currentChunkIndex = 0;
      const subtitleDuration = talkDuration / subtitleChunks.length;
      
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
        setExpressionState("neutral");
        if (subtitleIntervalRef.current) {
          clearInterval(subtitleIntervalRef.current);
          subtitleIntervalRef.current = null;
        }
        setSubtitle('');
        talkingTimeoutRef.current = null;
      }, talkDuration);
    }
  };
  
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            setBrandOverlay(prev => ({...prev, logo: event.target?.result as string}));
        };
        reader.readAsDataURL(file);
    }
  };


  return (
    <Card className="sticky top-20">
      <CardHeader>
        <CardTitle>Live Character Preview</CardTitle>
        <CardDescription>
          This is a real-time preview of your character. Changes to body, face,
          and skin will be reflected here instantly.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="aspect-square relative flex items-center justify-center overflow-hidden rounded-lg mb-4">
          {isCaptureMode && (
            <Badge variant="default" className="absolute top-2 right-2 z-10 bg-green-500 text-white">
              Ready for Export
            </Badge>
          )}
          <IllustratedModel
            height={character.height}
            weight={character.weight}
            bodyType={character.bodyType}
            skinTone={character.skinTone}
            faceShape={character.faceShape}
            jawline={character.jawline}
            chin={character.chin}
            nose={character.nose}
            lips={character.lips}
            eyeColor={character.eyeColor}
            eyeType={character.eyeType}
            hairType={character.hairType}
            hairLength={character.hairLength}
            hairColor={character.hairColor}
            top={character.top}
            bottom={character.bottom}
            clothingColor={character.clothingColor}
            showLogo={character.showLogo}
            animationState={animationState}
            expressionState={expressionState}
            pose={pose}
            cameraView={cameraView}
            background={background}
            isCaptureMode={isCaptureMode}
          />
           {(brandOverlay.name || brandOverlay.logo || brandOverlay.cta) && (
            <div className="absolute top-4 left-4 z-10 text-white p-2 rounded-md bg-black/30 text-left space-y-1">
              <div className="flex items-center gap-2">
                {brandOverlay.logo && <img src={brandOverlay.logo} alt="Brand Logo" className="h-8 w-8 object-contain rounded" />}
                {brandOverlay.name && <p className="font-bold text-lg">{brandOverlay.name}</p>}
              </div>
              {brandOverlay.cta && <p className="text-sm bg-primary text-primary-foreground px-2 py-1 rounded text-center">{brandOverlay.cta}</p>}
            </div>
          )}

          {isTalking && subtitle && (
            <div className="absolute bottom-4 left-4 right-4 z-10 text-center">
                <p className={cn(
                    "inline-block text-white font-semibold",
                    subtitleStyle.size === 'small' && 'text-sm',
                    subtitleStyle.size === 'medium' && 'text-lg',
                    subtitleStyle.size === 'large' && 'text-xl',
                    subtitleStyle.background && 'bg-black/50 px-3 py-1 rounded-md'
                )}>
                    {subtitle}
                </p>
            </div>
          )}
        </div>
        <div className="space-y-4">
          <div>
            <Label className="text-xs text-muted-foreground">Camera & Pose</Label>
            <div className="grid grid-cols-3 gap-2 mt-1">
              <Button size="sm" variant={pose === 'left' ? 'default' : 'secondary'} onClick={() => setPose('left')} disabled={isCaptureMode}>Left</Button>
              <Button size="sm" variant={pose === 'front' ? 'default' : 'secondary'} onClick={() => setPose('front')} disabled={isCaptureMode}>Front</Button>
              <Button size="sm" variant={pose === 'right' ? 'default' : 'secondary'} onClick={() => setPose('right')} disabled={isCaptureMode}>Right</Button>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <Button size="sm" variant={cameraView === 'full' ? 'default' : 'secondary'} onClick={() => setCameraView('full')} disabled={isCaptureMode}>Full Body</Button>
              <Button size="sm" variant={cameraView === 'upper' ? 'default' : 'secondary'} onClick={() => setCameraView('upper')} disabled={isCaptureMode}>Upper Body</Button>
            </div>
          </div>

          <div>
            <Label className="text-xs text-muted-foreground">Animation</Label>
            <div className="grid grid-cols-2 gap-2 mt-1">
              <Button
                size="sm"
                variant={animationState === "idle" ? "default" : "secondary"}
                onClick={() => setAnimationState("idle")}
                disabled={isCaptureMode}
              >
                Idle
              </Button>
              <Button
                size="sm"
                variant={animationState === "walk" ? "default" : "secondary"}
                onClick={() => setAnimationState("walk")}
                disabled={isCaptureMode}
              >
                <Play className="mr-2 h-4 w-4" /> Walk
              </Button>
            </div>
          </div>

          <div>
            <Label className="text-xs text-muted-foreground">Expression</Label>
            <div className="grid grid-cols-2 gap-2 mt-1">
              <Button
                size="sm"
                variant={expressionState === "neutral" ? "default" : "secondary"}
                onClick={() => handleExpressionChange("neutral")}
                disabled={isCaptureMode}
              >
                Neutral
              </Button>
              <Button
                size="sm"
                variant={expressionState === "smile" ? "default" : "secondary"}
                onClick={() => handleExpressionChange("smile")}
                disabled={isCaptureMode}
              >
                Smile
              </Button>
              <Button
                size="sm"
                variant={expressionState === "serious" ? "default" : "secondary"}
                onClick={() => handleExpressionChange("serious")}
                disabled={isCaptureMode}
              >
                Serious
              </Button>
              <Button
                size="sm"
                variant={expressionState === "talking" && !isTalking ? "default" : "secondary"}
                onClick={() => handleExpressionChange("talking")}
                disabled={isCaptureMode}
              >
                Talking
              </Button>
            </div>
          </div>
           <div>
            <Label className="text-xs text-muted-foreground">Script & Talking Preview</Label>
            <Textarea
              className="mt-1"
              rows={3}
              placeholder="Enter a short script for the talking animation..."
              value={script}
              onChange={(e) => setScript(e.target.value)}
              disabled={isCaptureMode}
            />
            <Button
              className="mt-2 w-full"
              size="sm"
              variant={isTalking ? 'destructive' : 'secondary'}
              onClick={handleToggleTalking}
              disabled={isCaptureMode || !script}
            >
              {isTalking ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
              {isTalking ? 'Stop Preview' : 'Play Talking Preview'}
            </Button>
          </div>
           <div>
            <Label className="text-xs text-muted-foreground">Subtitles</Label>
            <div className="grid grid-cols-2 gap-2 mt-1">
                <Select
                    value={subtitleStyle.size}
                    onValueChange={(value: 'small' | 'medium' | 'large') => setSubtitleStyle(prev => ({...prev, size: value}))}
                    disabled={isCaptureMode}
                >
                    <SelectTrigger><SelectValue/></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="small">Small</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="large">Large</SelectItem>
                    </SelectContent>
                </Select>
                <div className="flex items-center space-x-2">
                    <Switch 
                        id="subtitle-bg" 
                        checked={subtitleStyle.background} 
                        onCheckedChange={(checked) => setSubtitleStyle(prev => ({...prev, background: checked}))}
                        disabled={isCaptureMode}
                    />
                    <Label htmlFor="subtitle-bg">Background</Label>
                </div>
            </div>
          </div>
           <div>
              <Label className="text-xs text-muted-foreground">Brand Overlay</Label>
              <div className="space-y-2 mt-1">
                  <Input 
                      placeholder="Brand Name"
                      value={brandOverlay.name}
                      onChange={(e) => setBrandOverlay(prev => ({...prev, name: e.target.value}))}
                      disabled={isCaptureMode}
                  />
                  <Input 
                      placeholder="CTA Text (e.g., Buy Now)"
                      value={brandOverlay.cta}
                      onChange={(e) => setBrandOverlay(prev => ({...prev, cta: e.target.value}))}
                      disabled={isCaptureMode}
                  />
                  <Input 
                      type="file"
                      accept="image/png, image/jpeg"
                      onChange={handleLogoUpload}
                      disabled={isCaptureMode}
                      className="text-xs"
                  />
              </div>
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">Background</Label>
            <div className="grid grid-cols-3 gap-2 mt-1">
              <Button size="sm" variant={background === 'plain-light' ? 'default' : 'secondary'} onClick={() => setBackground('plain-light')} disabled={isCaptureMode}>Light</Button>
              <Button size="sm" variant={background === 'plain-dark' ? 'default' : 'secondary'} onClick={() => setBackground('plain-dark')} disabled={isCaptureMode}>Dark</Button>
              <Button size="sm" variant={background === 'studio' ? 'default' : 'secondary'} onClick={() => setBackground('studio')} disabled={isCaptureMode}>Studio</Button>
              <Button size="sm" variant={background === 'indoor' ? 'default' : 'secondary'} onClick={() => setBackground('indoor')} disabled={isCaptureMode}>Indoor</Button>
              <Button size="sm" variant={background === 'outdoor' ? 'default' : 'secondary'} onClick={() => setBackground('outdoor')} disabled={isCaptureMode}>Outdoor</Button>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button
          size="lg"
          variant={isCaptureMode ? "destructive" : "default"}
          className="w-full"
          onClick={() => setIsCaptureMode(!isCaptureMode)}
        >
          <Camera className="mr-2" />
          {isCaptureMode ? "Exit Capture Mode" : "Enter Capture Mode"}
        </Button>
      </CardFooter>
    </Card>
  );
}
