
'use client';

import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, AlertTriangle } from "lucide-react";
import Link from "next/link";

export default function LegalPage() {
  return (
    <div>
      <PageHeader
        title="Legal & AI Disclosure"
        description="Important information about our services and the use of AI-generated content."
      />
      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              AI-Generated Content
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              The core of Influencer Automation Studio (IAS) is the generation of content using advanced artificial intelligence models. This includes, but is not limited to, AI influencers, images, videos, voice-overs, and scripts ("AI Content").
            </p>
            <p>
              While we strive to provide high-quality and coherent AI Content, it is generated algorithmically and may contain inaccuracies, unexpected results, or artifacts. All AI Content should be reviewed carefully before use.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              User Responsibility
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              You are solely responsible for the AI Content you create, share, and publish using IAS. It is your responsibility to ensure that your use of the AI Content complies with all applicable laws, regulations, and platform-specific terms of service (e.g., social media guidelines).
            </p>
            <p>
             Use of our services to create hateful, discriminatory, defamatory, or illegal content is strictly prohibited. Furthermore, creating content that infringes on the rights of third parties, including intellectual property and privacy rights, is not permitted. Misleading use of AI-generated faces, especially of real individuals without their consent, is a violation of our terms.
            </p>
          </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>Legal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-muted-foreground">
                <p>For more detailed information, please review our official legal documents:</p>
                <ul className="list-disc list-inside">
                    <li><Link href="#" className="text-primary hover:underline">Terms of Service</Link> (Placeholder)</li>
                    <li><Link href="#" className="text-primary hover:underline">Privacy Policy</Link> (Placeholder)</li>
                </ul>
                <p className="pt-4 text-xs">These documents are placeholders and do not constitute legal advice. They will be replaced with formal legal agreements in a future version.</p>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
