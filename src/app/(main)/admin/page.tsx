'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppData } from '../_context/app-context';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Loader2, ShieldCheck, Users, Package, FolderKanban } from 'lucide-react';
import type { Project } from '@/lib/types';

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
    const { authUser, isLoading } = useAppData();
    const router = useRouter();
    const [allUsers, setAllUsers] = useState<StoredUser[]>([]);
    const [stats, setStats] = useState<AdminStats | null>(null);
    const [isDataLoading, setIsDataLoading] = useState(true);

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

            <Card>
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
            <p className="text-xs text-muted-foreground mt-4">Data is sourced from local storage for demonstration purposes.</p>
        </div>
    );
}
