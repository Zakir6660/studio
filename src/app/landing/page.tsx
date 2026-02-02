
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { LogoIcon } from '@/components/ui/logo-icon';
import { ArrowRight, Video, Users, Store, CheckCircle } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

function LandingHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/landing" className="flex items-center gap-2">
          <LogoIcon className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold font-headline">
            Influencer Automation Studio
          </span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/login">
            <Button variant="ghost">Log In</Button>
          </Link>
          <Link href="/signup">
            <Button>Sign Up Free</Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}

function LandingFooter() {
  return (
    <footer className="bg-muted">
      <div className="container mx-auto py-8 px-4 md:px-6 text-center text-muted-foreground">
        <p className="text-sm">&copy; {new Date().getFullYear()} Influencer Automation Studio (IAS). All Rights Reserved. | <Link href="/legal" className="hover:underline">Legal & AI Disclosure</Link></p>
      </div>
    </footer>
  );
}

const useCases = [
    {
        icon: Users,
        title: "For Creators & Influencers",
        description: "Scale your content production effortlessly. Create endless variations of your digital persona for different platforms and campaigns without burning out.",
        image: PlaceHolderImages.find(img => img.id === 'landing-use-case-creator'),
    },
    {
        icon: Store,
        title: "For E-Commerce & Shops",
        description: "Stop paying for expensive video shoots. Use your own footage and overlay a professional AI presenter to create engaging product ads in minutes.",
        image: PlaceHolderImages.find(img => img.id === 'landing-use-case-shop'),
    },
    {
        icon: Video,
        title: "For Marketing Agencies",
        description: "Deliver high-quality, branded video content to your clients faster than ever. Manage multiple brand kits and AI presenters from a single dashboard.",
        image: PlaceHolderImages.find(img => img.id === 'landing-use-case-agency'),
    }
];

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'landing-hero');
  const influencerImage = PlaceHolderImages.find(img => img.id === 'landing-influencer');
  const hybridImage = PlaceHolderImages.find(img => img.id === 'landing-hybrid');

  return (
    <div className="bg-background text-foreground">
      <LandingHeader />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32">
            <div className="absolute inset-0 opacity-10 -z-10">
                {heroImage && <Image src={heroImage.imageUrl} alt="Abstract background" layout="fill" objectFit="cover" data-ai-hint={heroImage.imageHint}/>}
            </div>
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tight">
              Create Studio-Quality Ads with AI Presenters
            </h1>
            <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
              Influencer Automation Studio (IAS) lets you combine real-world video with customizable AI influencers to produce engaging, on-brand video ads in minutes, not weeks.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Link href="/signup">
                <Button size="lg">
                  Start Creating For Free
                  <ArrowRight className="ml-2" />
                </Button>
              </Link>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">No credit card required. Cancel anytime.</p>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 bg-muted">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-headline">The Future of Video Advertising</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        IAS is built around two core concepts to revolutionize your content workflow.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold">1. Custom AI Influencers</h3>
                        <p className="text-muted-foreground">
                            Design your perfect brand ambassador from the ground up. Control every detail from appearance to clothing, and save them to your brand kit for consistent use across all your campaigns. Your AI influencer becomes a tireless, on-brand asset.
                        </p>
                        <ul className="space-y-2 text-muted-foreground">
                            <li className="flex items-start"><CheckCircle className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" /><span>Detailed customization for unique characters.</span></li>
                            <li className="flex items-start"><CheckCircle className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" /><span>Save and manage multiple influencers.</span></li>
                        </ul>
                    </div>
                    <div className="aspect-square rounded-lg overflow-hidden border shadow-lg">
                        {influencerImage && <Image src={influencerImage.imageUrl} alt="AI Influencer" width={600} height={600} className="w-full h-full object-cover" data-ai-hint={influencerImage.imageHint} />}
                    </div>
                </div>
                 <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center mt-16">
                     <div className="aspect-square rounded-lg overflow-hidden border shadow-lg md:order-last">
                        {hybridImage && <Image src={hybridImage.imageUrl} alt="Hybrid Ad" width={600} height={600} className="w-full h-full object-cover" data-ai-hint={hybridImage.imageHint} />}
                    </div>
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold">2. Hybrid Ads: Real Video + AI Presenter</h3>
                        <p className="text-muted-foreground">
                           The core of IAS. Upload your own real-world footage—a tour of your shop, a product demo, or a lifestyle scene—and seamlessly overlay your AI influencer as a presenter. The AI guides the viewer, explains features, and delivers your call-to-action.
                        </p>
                        <ul className="space-y-2 text-muted-foreground">
                            <li className="flex items-start"><CheckCircle className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" /><span>Merge real footage with a virtual host.</span></li>
                            <li className="flex items-start"><CheckCircle className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" /><span>Cost-effective alternative to live-action shoots.</span></li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        {/* Use Cases Section */}
        <section id="use-cases" className="py-20">
             <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-headline">Built For Your Workflow</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        Whether you're a solo creator or a global agency, IAS scales to your needs.
                    </p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {useCases.map((useCase) => (
                        <div key={useCase.title} className="bg-card border rounded-lg overflow-hidden flex flex-col">
                            {useCase.image && (
                                <div className="aspect-video relative">
                                    <Image src={useCase.image.imageUrl} alt={useCase.title} layout="fill" objectFit="cover" data-ai-hint={useCase.image.imageHint} />
                                </div>
                            )}
                            <div className="p-6 flex-grow flex flex-col">
                                <useCase.icon className="h-8 w-8 text-primary mb-4"/>
                                <h3 className="text-xl font-bold mb-2">{useCase.title}</h3>
                                <p className="text-muted-foreground flex-grow">{useCase.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
            <div className="container mx-auto px-4 md:px-6 text-center">
                <h2 className="text-3xl md:text-4xl font-bold font-headline">Ready to Create Smarter?</h2>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-primary-foreground/80">
                    Join hundreds of creators and brands building the next generation of video content. Get started for free today.
                </p>
                 <div className="mt-8 flex justify-center gap-4">
                    <Link href="/signup">
                        <Button size="lg" variant="secondary">
                            Get Started Now
                            <ArrowRight className="ml-2" />
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
      </main>
      <LandingFooter />
    </div>
  );
}
