
import { PageHeader } from "@/components/page-header";
import { PromptAdForm } from "./prompt-ad-form";

export default function PromptAdPage() {
  return (
    <div>
      <PageHeader
        title="Prompt-Based Ad Builder"
        description="Describe your ad in a single prompt. We'll automatically structure it for you."
      />
      <PromptAdForm />
    </div>
  );
}
