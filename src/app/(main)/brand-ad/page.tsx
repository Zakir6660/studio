import { PageHeader } from "@/components/page-header";
import { BrandAdForm } from "./brand-ad-form";

export default function BrandAdPage() {
  return (
    <div>
      <PageHeader
        title="Brand Ad Creator"
        description="Auto-generate a 15-second brand ad. Upload your product, write a script, and let your AI influencer do the rest."
      />
      <BrandAdForm />
    </div>
  );
}
