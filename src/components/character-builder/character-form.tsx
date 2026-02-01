"use client";

import { useState } from "react";
import { Accordion } from "@/components/ui/accordion";
import { LivePreview } from "./live-preview";
import { Character } from "@/lib/types";
import { BodyCard } from "./body-card";
import { FaceCard } from "./face-card";
import { EyesCard } from "./eyes-card";
import { HairCard } from "./hair-card";
import { SkinCard } from "./skin-card";
import { ClothingCard } from "./clothing-card";
import { ExtrasCard } from "./extras-card";
import { Button } from "../ui/button";
import { Save } from "lucide-react";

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

export function CharacterForm() {
  const [character, setCharacter] = useState<Character>(initialCharacter);

  const updateCharacter = (updates: Partial<Character>) => {
    setCharacter((prev) => ({ ...prev, ...updates }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-4">
        <Accordion type="multiple" defaultValue={["body", "face"]} className="w-full">
          <BodyCard character={character} updateCharacter={updateCharacter} />
          <FaceCard character={character} updateCharacter={updateCharacter} />
          <EyesCard character={character} updateCharacter={updateCharacter} />
          <HairCard character={character} updateCharacter={updateCharacter} />
          <SkinCard character={character} updateCharacter={updateCharacter} />
          <ClothingCard character={character} updateCharacter={updateCharacter} />
          <ExtrasCard character={character} updateCharacter={updateCharacter} />
        </Accordion>
        <Button size="lg" className="w-full md:w-auto">
          <Save />
          Save Character
        </Button>
      </div>
      <div className="lg:col-span-1">
        <LivePreview character={character} />
      </div>
    </div>
  );
}
