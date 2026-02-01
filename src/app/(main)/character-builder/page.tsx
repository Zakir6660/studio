import { PageHeader } from "@/components/page-header";
import { CharacterForm } from "@/components/character-builder/character-form";

export default function CharacterBuilderPage() {
  return (
    <div>
      <PageHeader
        title="AI Character Builder"
        description="Craft your unique AI influencer from the ground up. Every change is reflected instantly in the live preview."
      />
      <CharacterForm />
    </div>
  );
}
