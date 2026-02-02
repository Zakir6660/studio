

export type Character = {
  gender: 'Male' | 'Female' | 'Other';
  age: number;
  height: number;
  weight: number;
  bodyType: 'Slim' | 'Athletic' | 'Heavy' | 'Bulky';
  faceShape: string;
  jawline: string;
  cheeks: string;
  chin: string;
  nose: string;
  lips: string;
  eyeColor: string;
  eyeType: string;
  specialEyes: string;
  hairType: string;
  hairLength: string;
  hairColor: string;
  beard: string;
  skinTone: string;
  skinMaterial: string;
  skinConditions: string[];
  surfacePatterns: string;
  ears: string;
  horns: string;
  teeth: string;
  tongue: string;
  top: 'T-Shirt' | 'Shirt' | 'Jacket';
  bottom: 'Pants' | 'Jeans';
  clothingColor: string;
  showLogo: boolean;
};

export type SubtitleStyle = {
  size: 'small' | 'medium' | 'large';
  background: boolean;
  color: string;
  position: 'bottom' | 'top';
};

export type LivePreviewSettings = {
  animationState: "idle" | "walk" | "pointing";
  expressionState: "neutral" | "smile" | "serious" | "talking";
  pose: "front" | "left" | "right";
  cameraView: "full" | "upper";
  background: "plain-light" | "plain-dark" | "studio" | "indoor" | "outdoor" | "transparent";
  script: string;
  subtitleStyle: SubtitleStyle;
  brandOverlay: {
    name: string;
    logo: string | null;
    cta: string;
  };
  aspectRatio: '9:16' | '1:1' | '16:9';
  videoDuration: number;
  isCaptureMode: boolean;
  watermark: string;
  showWatermarkOnPreview: boolean;
};

export type AdTemplate = {
  id: string;
  name: string;
  character: Character;
  settings: LivePreviewSettings;
};

export type BrandKit = {
  id: string;
  name: string;
  logo: string | null;
  primaryColor: string;
  secondaryColor: string;
  subtitleStyle: SubtitleStyle;
  watermarkText: string;
};

export type ExportRecord = {
  id: string;
  name: string;
  source: string;
  thumbnail: string; // data URI
  type: 'Image' | 'Video';
  aspectRatio: '9:16' | '1:1' | '16:9';
  timestamp: string; // ISO string
  version: number;
  character: Character;
  settings: LivePreviewSettings;
};

export type Project = {
  id: string;
  name: string;
  character: Character;
  settings: LivePreviewSettings;
  activeTemplateId: string | null;
  activeBrandKitId: string | null;
  exportHistory: ExportRecord[];
  status: 'Pending' | 'Approved' | 'Needs Changes';
  feedbackNotes: string;
  statusTimestamp: string | null;
};

export type UserTier = 'free' | 'pro' | 'premium';

export type FeatureFlag = {
    id: string;
    name: string;
    description: string;
    enabled: boolean;
    allowedTiers: UserTier[];
    badge?: 'New' | 'Beta' | null;
};

export type Notification = {
  id: string;
  title: string;
  description: string;
  timestamp: string; // ISO string
  read: boolean;
  type: 'feedback' | 'export' | 'feature' | 'system';
  projectId?: string; // Optional: to link to a project
};
