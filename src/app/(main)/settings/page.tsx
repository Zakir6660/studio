
'use client';

import { useAppData } from "../_context/app-context";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Loader2, Rocket, LogOut, User, Building, Sun, Moon, Laptop } from "lucide-react";
import Link from "next/link";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTheme } from "next-themes";


export default function SettingsPage() {
    const { userTier, authUser, logout, updateAuthUser } = useAppData();
    const { theme, setTheme } = useTheme();

    const getUsageLimits = () => {
        switch (userTier) {
            case 'pro':
                return "Unlimited Projects / 5 Brand Kits";
            case 'premium':
                return "Unlimited Projects / Unlimited Brand Kits";
            case 'free':
            default:
                return "2 Projects / 1 Brand Kit";
        }
    }

    if (!authUser) {
      return (
        <div className="flex items-center justify-center">
            <Loader2 className="animate-spin" />
        </div>
      );
    }

    return (
        <div>
            <PageHeader title="Profile & Settings" description="Manage your account, plan, and application preferences." />
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader>
                        <CardTitle>My Profile</CardTitle>
                        <CardDescription>This is your public information.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-1">
                            <Label>Name</Label>
                            <p className="font-medium">{authUser.name}</p>
                        </div>
                        <div className="space-y-1">
                            <Label>Email</Label>
                            <p className="font-medium">{authUser.email}</p>
                        </div>
                    </CardContent>
                    <CardFooter className="gap-2">
                         <Button variant="outline" disabled>Edit Profile</Button>
                         <Button variant="destructive" onClick={logout}>
                            <LogOut className="mr-2" />
                            Log Out
                         </Button>
                    </CardFooter>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>My Plan</CardTitle>
                        <CardDescription>Your current subscription and usage.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between items-center">
                            <Label>Current Plan</Label>
                            <Badge variant={userTier === 'free' ? 'secondary' : 'default'} className="capitalize">{userTier}</Badge>
                        </div>
                        <div className="space-y-1">
                            <Label>Usage Limits</Label>
                            <p className="font-medium text-sm">{getUsageLimits()}</p>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Link href="/pricing" className="w-full">
                            <Button className="w-full"><Rocket className="mr-2"/> Upgrade Plan</Button>
                        </Link>
                    </CardFooter>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Preferences</CardTitle>
                        <CardDescription>Customize your experience.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                       <div className="space-y-1">
                            <Label>Appearance</Label>
                             <Select value={theme} onValueChange={setTheme}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select theme" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="light">
                                        <div className="flex items-center gap-2">
                                            <Sun /> Light
                                        </div>
                                    </SelectItem>
                                    <SelectItem value="dark">
                                        <div className="flex items-center gap-2">
                                            <Moon /> Dark
                                        </div>
                                    </SelectItem>
                                    <SelectItem value="system">
                                        <div className="flex items-center gap-2">
                                            <Laptop /> System
                                        </div>
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                       </div>
                       <div className="space-y-1">
                            <Label>My Role</Label>
                            <Select 
                                value={authUser.role || ''} 
                                onValueChange={(value: 'creator' | 'agency') => updateAuthUser({ role: value })}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select your role" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="creator">
                                        <div className="flex items-center gap-2">
                                            <User /> Creator
                                        </div>
                                    </SelectItem>
                                    <SelectItem value="agency">
                                         <div className="flex items-center gap-2">
                                            <Building /> Agency
                                        </div>
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                       </div>
                    </CardContent>
                    <CardFooter>
                        <p className="text-xs text-muted-foreground">Changes are saved automatically.</p>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
