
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
  PlusSquare,
  LogOut,
} from 'lucide-react';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Button } from '../ui/button';
import { useAppData } from '@/app/(main)/_context/app-context';

const navItems = [
  { href: '/analytics', icon: BarChart3, label: 'Dashboard' },
  { href: '/projects', icon: FolderKanban, label: 'Projects' },
  { href: '/character-builder', icon: PlusSquare, label: 'Create Ad' },
  { href: '/my-creations', icon: Sparkles, label: 'My Creations' },
  { href: '/brand-kits', icon: Palette, label: 'Brand Kits' },
  { href: '/feedback', icon: MessageSquare, label: 'Client Feedback' },
];

const aiToolsNavItems = [
    { href: '/voice-over', icon: Volume2, label: 'AI Voice Over' },
    { href: '/brand-ad', icon: BotMessageSquare, label: 'Brand Ad' },
    { href: '/image-generation', icon: ImageIcon, label: 'Image Generation' },
    { href: '/video-generation', icon: Clapperboard, label: 'Video Generation' },
    { href: '/face-swap', icon: Swords, label: 'Face Swap' },
    { href: '/hybrid-ad', icon: Layers, label: 'Hybrid Ad' },
];

const bottomNavItems = [
    { href: '/settings', icon: Settings, label: 'Profile & Settings' },
    { href: '/pricing', icon: Star, label: 'Pricing & Upgrade' },
]

export function SidebarNav() {
  const pathname = usePathname();
  const { authUser, logout } = useAppData();

  const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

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
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                 <SidebarMenuButton tooltip="AI Tools">
                    <BotMessageSquare />
                    <span>AI Tools</span>
                </SidebarMenuButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="right" align="start" className="w-56 mb-2">
                 {aiToolsNavItems.map((item) => (
                     <Link href={item.href} key={item.href}>
                        <DropdownMenuItem>
                            <item.icon className="mr-2" />
                            <span>{item.label}</span>
                        </DropdownMenuItem>
                    </Link>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>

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
          {authUser ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="w-full justify-start group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:w-auto p-2 h-auto">
                   <Avatar className="h-8 w-8">
                        <AvatarFallback>{getInitials(authUser.name)}</AvatarFallback>
                    </Avatar>
                   <div className="group-data-[collapsible=icon]:hidden ml-2 text-left">
                        <p className="text-sm font-medium">{authUser.name}</p>
                        <p className="text-xs text-muted-foreground">{authUser.email}</p>
                   </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="right" align="end" className="w-56 mb-2">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <Link href="/settings">
                    <DropdownMenuItem>
                        <Settings className="mr-2" />
                        <span>Settings</span>
                    </DropdownMenuItem>
                </Link>
                <Link href="/pricing">
                    <DropdownMenuItem>
                        <Star className="mr-2" />
                        <span>Upgrade Plan</span>
                    </DropdownMenuItem>
                </Link>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-destructive focus:text-destructive focus:bg-destructive/10">
                  <LogOut className="mr-2" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link href="/login" className="w-full">
              <Button variant="outline" className="w-full justify-start group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:w-auto p-2">
                  <User className="h-4 w-4" />
                  <span className="group-data-[collapsible=icon]:hidden ml-2">Login</span>
              </Button>
            </Link>
          )}
      </SidebarFooter>
    </Sidebar>
  );
}
