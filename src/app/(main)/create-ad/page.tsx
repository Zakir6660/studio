import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Wand2, Layers, Construction } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const creationOptions = [
    {
        title: "Quick Create (Prompt-based)",
        description: "Describe your ad in a single prompt and let our AI generate a complete, editable video structure for you.",
        href: "/prompt-ad",
        icon: Wand2,
        badge: "Fastest",
    },
    {
        title: "AI Presenter (Hybrid Ad)",
        description: "Combine your real-world footage with a virtual influencer who acts as a presenter, overlaying your video.",
        href: "/hybrid-ad",
        icon: Layers,
        badge: "Most Popular",
    },
    {
        title: "Manual Builder",
        description: "For ultimate control. Build your character and scene from the ground up, fine-tuning every single detail.",
        href: "/character-builder",
        icon: Construction,
        badge: "Advanced",
    },
];

export default function CreateAdPage() {
    return (
        <div>
            <PageHeader
                title="How would you like to create?"
                description="Choose a creation method that best fits your needs. You can always switch later."
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {creationOptions.map((option) => (
                    <Link href={option.href} key={option.href} className="block hover:no-underline">
                        <Card className="h-full flex flex-col hover:border-primary hover:shadow-lg transition-all group">
                            <CardHeader>
                                <div className="flex justify-between items-center">
                                    <div className="bg-primary/10 text-primary p-3 rounded-lg">
                                        <option.icon className="w-6 h-6" />
                                    </div>
                                    <div className={cn(
                                        "text-xs font-bold uppercase py-1 px-2.5 rounded-full",
                                        option.badge === "Fastest" && "bg-blue-100 text-blue-800",
                                        option.badge === "Most Popular" && "bg-purple-100 text-purple-800",
                                        option.badge === "Advanced" && "bg-gray-100 text-gray-800",
                                    )}>{option.badge}</div>
                                </div>
                                <CardTitle className="pt-4">{option.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <CardDescription>{option.description}</CardDescription>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    );
}
