
import { PageHeader } from "@/components/page-header";
import { PromptAdForm } from "./prompt-ad-form";

export default function PromptAdPage() {
  return (
    <div>
      <PageHeader
        title="One-Prompt Video Builder"
        description="Describe your ad in a single prompt. We'll generate an editable video structure with sections, timings, and settings for you to customize."
      />
      <PromptAdForm />
    </div>
  );
}
