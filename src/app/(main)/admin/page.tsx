
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppData } from '../_context/app-context';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Loader2, Users, Package, FolderKanban, Info, CheckCircle, XCircle, Shield } from 'lucide-react';
import type { Project, FeatureFlag } from '@/lib/types';

type StoredUser = {
    name: string;
    email: string;
    tier: 'free' | 'pro' | 'premium';
    role: 'creator' | 'agency' | null;
    hasCompletedOnboarding: boolean;
};

type AdminStats = {
    totalUsers: number;
    totalProjects: number;
    totalExports: number;
};

export default function AdminPage() {
    const { authUser, isLoading, userTier, featureFlags } = useAppData();
    const router = useRouter();
    const [allUsers, setAllUsers] = useState<StoredUser[]>([]);
    const [stats, setStats] = useState<AdminStats | null>(null);
    const [isDataLoading, setIsDataLoading] = useState(true);
    const [environment, setEnvironment] = useState('production');

    useEffect(() => {
        // This will run only on the client, where process.env.NODE_ENV is available
        setEnvironment(process.env.NODE_ENV);
    }, []);

    useEffect(() => {
        if (!isLoading) {
            if (!authUser?.isAdmin) {
                router.replace('/analytics');
                return;
            }

            try {
                const usersJSON = localStorage.getItem('virtubrand_users');
                const projectsJSON = localStorage.getItem('virtubrand_projects');

                const users = usersJSON ? JSON.parse(usersJSON) : [];
                const projects = projectsJSON ? JSON.parse(projectsJSON) : [];

                setAllUsers(users);

                const totalExports = projects.reduce(
                  (sum: number, p: Project) => sum + (p.exportHistory?.length || 0),
                  0
                );

                setStats({
                    totalUsers: users.length,
                    totalProjects: projects.length,
                    totalExports: totalExports,
                });
            } catch (error) {
                console.error("Failed to load admin data from localStorage", error);
            } finally {
                setIsDataLoading(false);
            }
        }
    }, [isLoading, authUser, router]);

    if (isLoading || isDataLoading) {
        return (
            <div className="flex h-[50vh] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        );
    }
    
    if (!authUser?.isAdmin) {
        return null; // Redirect is happening in useEffect
    }


    return (
        <div>
            <PageHeader
                title="Admin Panel"
                description="Super user access for application monitoring and user management."
            />
            
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats?.totalUsers || 0}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
                        <FolderKanban className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats?.totalProjects || 0}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Exports</CardTitle>
                        <Package className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats?.totalExports || 0}</div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>User Management</CardTitle>
                        <CardDescription>
                            List of all registered users in the application.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Plan</TableHead>
                                    <TableHead>Role</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {allUsers.map((user) => (
                                    <TableRow key={user.email}>
                                        <TableCell className="font-medium">{user.name}</TableCell>
                                        <TableCell>{user.email}</TableCell>
                                        <TableCell>
                                            <Badge variant={user.tier === 'free' ? 'secondary' : 'default'} className="capitalize">{user.tier}</Badge>
                                        </TableCell>
                                        <TableCell className="capitalize">{user.role || 'N/A'}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Info className="h-5 w-5" />
                            System Information
                        </CardTitle>
                        <CardDescription>
                            Read-only system status and configuration.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                        <div className="flex justify-between items-center text-primary font-semibold border-b pb-2">
                             <span className="flex items-center gap-2">
                                <Shield className="h-4 w-4" />
                                Admin Status
                            </span>
                            <Badge variant="default" className="bg-primary/10 text-primary border-primary/20">Active</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-muted-foreground">App Version</span>
                            <Badge variant="secondary">0.1.0</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-muted-foreground">Environment</span>
                            <Badge variant={environment === 'development' ? 'default' : 'secondary'} className="capitalize">{environment}</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-muted-foreground">AI Backend</span>
                            <Badge variant="secondary">Genkit</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-muted-foreground">Feature Gating</span>
                            <Badge variant="secondary">Active (Plan-based)</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-muted-foreground">Current Plan Sim</span>
                            <Badge variant="outline" className="capitalize">{userTier}</Badge>
                        </div>
                    </CardContent>
                </Card>
                <Card className="lg:col-span-3">
                    <CardHeader>
                        <CardTitle>Feature Flag Status</CardTitle>
                        <CardDescription>
                            Overview of all application features and their current status.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Feature</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Allowed Tiers</TableHead>
                                    <TableHead>Badge</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {featureFlags.map((flag: FeatureFlag) => (
                                    <TableRow key={flag.id}>
                                        <TableCell className="font-medium">{flag.name}</TableCell>
                                        <TableCell>
                                            {flag.enabled ? (
                                                <Badge variant="default" className="bg-green-500 hover:bg-green-600"><CheckCircle className="mr-1 h-3 w-3" /> Enabled</Badge>
                                            ) : (
                                                <Badge variant="destructive"><XCircle className="mr-1 h-3 w-3" /> Disabled</Badge>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            {flag.allowedTiers.map(tier => (
                                                <Badge key={tier} variant="secondary" className="capitalize mr-1">{tier}</Badge>
                                            ))}
                                        </TableCell>
                                        <TableCell>
                                            {flag.badge ? <Badge variant="outline">{flag.badge}</Badge> : 'N/A'}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
            
            <p className="text-xs text-muted-foreground mt-4">Data is sourced from local storage for demonstration purposes.</p>
        </div>
    );
}
