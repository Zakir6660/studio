
import { PageHeader } from "@/components/page-header";
import { HybridAdForm } from "./hybrid-ad-form";

export default function HybridAdPage() {
  return (
    <div>
      <PageHeader
        title="Hybrid Ad Mode"
        description="Combine real-world footage with your AI influencer for dynamic, engaging ads."
      />
      <HybridAdForm />
    </div>
  );
}
