
'use client';

import { useAppData } from "../_context/app-context";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Loader2, Rocket, LogOut, User, Building, Sun, Moon, Laptop, Trash2, RotateCcw, Star } from "lucide-react";
import Link from "next/link";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTheme } from "next-themes";
import { useState } from "react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";


export default function SettingsPage() {
    const { userTier, authUser, logout, updateAuthUser, resetAppData, deleteAccount } = useAppData();
    const { theme, setTheme } = useTheme();

    const [resetAlertOpen, setResetAlertOpen] = useState(false);
    const [deleteAlertOpen, setDeleteAlertOpen] = useState(false);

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
                            <div className="flex items-center gap-2">
                                <p className="font-medium">{authUser.name}</p>
                                {authUser.isBeta && !authUser.isAdmin && <Badge variant="outline" className="border-blue-500 text-blue-500"><Star className="mr-1 h-3 w-3" />Beta User</Badge>}
                                {authUser.isAdmin && <Badge variant="destructive">Admin</Badge>}
                            </div>
                        </div>
                        <div className="space-y-1">
                            <Label>Email</Label>
                            <p className="font-medium">{authUser.email}</p>
                        </div>
                    </CardContent>
                    <CardFooter className="gap-2">
                         <Button variant="outline" disabled>Edit Profile</Button>
                         <Button variant="ghost" onClick={logout}>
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
            <Card className="mt-8 border-destructive/50">
                <CardHeader>
                    <CardTitle className="text-destructive">Danger Zone</CardTitle>
                    <CardDescription>These actions are permanent and cannot be undone. Please proceed with caution.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-8 pt-2 md:grid-cols-2">
                    <div className="flex flex-col">
                        <Label className="font-semibold">Reset Application Data</Label>
                        <p className="text-sm text-muted-foreground mt-1 flex-grow">This will delete all projects, brand kits, and templates, resetting the app to its factory state. Your account information will be preserved.</p>
                        <Button variant="outline" onClick={() => setResetAlertOpen(true)} className="mt-4 w-full sm:w-auto"><RotateCcw /> Reset App Data</Button>
                    </div>
                     <div className="flex flex-col">
                        <Label className="font-semibold">Delete Account</Label>
                        <p className="text-sm text-muted-foreground mt-1 flex-grow">This will permanently delete your account and all associated data from this browser. This action is irreversible.</p>
                        <Button variant="destructive" onClick={() => setDeleteAlertOpen(true)} className="mt-4 w-full sm:w-auto"><Trash2 /> Delete Account</Button>
                    </div>
                </CardContent>
            </Card>

             <AlertDialog open={resetAlertOpen} onOpenChange={setResetAlertOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will delete all your projects, brand kits, and other creative work. This action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={resetAppData} className={buttonVariants({ variant: "destructive" })}>Yes, Reset Data</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
            <AlertDialog open={deleteAlertOpen} onOpenChange={setDeleteAlertOpen}>
                 <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure you want to delete your account?</AlertDialogTitle>
                        <AlertDialogDescription>
                           This will permanently delete your account and all of your data from this browser. This action is irreversible.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={deleteAccount} className={buttonVariants({ variant: "destructive" })}>Yes, Delete My Account</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
