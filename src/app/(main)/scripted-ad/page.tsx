
import { PageHeader } from "@/components/page-header";
import { ScriptedAdForm } from "./scripted-ad-form";

export default function ScriptedAdPage() {
  return (
    <div>
      <PageHeader
        title="Script-Based Ad Builder"
        description="Paste your structured script to visualize the ad flow and timings."
      />
      <ScriptedAdForm />
    </div>
  );
}
