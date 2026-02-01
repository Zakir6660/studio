
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BotMessageSquare,
  Clapperboard,
  Image as ImageIcon,
  Palette,
  Sparkles,
  Swords,
  User,
  Volume2,
  BarChart3,
  Star,
  Layers,
  FolderKanban,
  MessageSquare,
  Settings,
  PlusSquare
} from 'lucide-react';

import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Button } from '../ui/button';

const navItems = [
  { href: '/analytics', icon: BarChart3, label: 'Dashboard' },
  { href: '/projects', icon: FolderKanban, label: 'Projects' },
  { href: '/character-builder', icon: PlusSquare, label: 'Create Ad' },
  { href: '/my-creations', icon: Sparkles, label: 'My Creations' },
  { href: '/brand-kits', icon: Palette, label: 'Brand Kits' },
  { href: '/feedback', icon: MessageSquare, label: 'Client Feedback' },
];

const bottomNavItems = [
    { href: '/settings', icon: Settings, label: 'Profile & Settings' },
    { href: '/pricing', icon: Star, label: 'Pricing & Upgrade' },
]

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" className="group-data-[collapsible=icon]:w-14">
      <SidebarHeader className="h-20 p-2.5 flex items-center">
        <Link href="/" className="flex items-center gap-2">
          <Sparkles className="w-8 h-8 text-primary" />
          <div className="group-data-[collapsible=icon]:hidden">
            <h1 className="text-xl font-headline font-semibold text-primary">
              VirtuBrand
            </h1>
            <p className="text-[11px] text-muted-foreground -mt-1 max-w-[150px] leading-tight">
              Create virtual influencers & brand videos
            </p>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarMenu className="flex-1 p-2.5">
        {navItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <Link href={item.href}>
              <SidebarMenuButton
                isActive={pathname.startsWith(item.href)}
                tooltip={item.label}
              >
                <item.icon />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
         <div className="flex-grow" />
        {bottomNavItems.map((item) => (
            <SidebarMenuItem key={item.href}>
                <Link href={item.href}>
                <SidebarMenuButton
                    isActive={pathname.startsWith(item.href)}
                    tooltip={item.label}
                >
                    <item.icon />
                    <span>{item.label}</span>
                </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
        ))}
      </SidebarMenu>
      <SidebarFooter className="p-2.5">
          <Button variant="outline" className="w-full justify-start group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:w-auto p-2">
            <User className="h-4 w-4" />
            <span className="group-data-[collapsible=icon]:hidden ml-2">Login</span>
          </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
