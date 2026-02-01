import { PageHeader } from "@/components/page-header";
import { VoiceOverForm } from "./voice-over-form";

export default function VoiceOverPage() {
  return (
    <div>
      <PageHeader
        title="AI Voice Over"
        description="Generate high-quality voice overs from text in multiple languages and styles."
      />
      <VoiceOverForm />
    </div>
  );
}
