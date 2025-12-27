'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase';
import {
    LayoutDashboard,
    Users,
    FileText,
    Settings,
    LogOut,
    Building2,
    GraduationCap,
    Briefcase
} from 'lucide-react';
import { useEffect, useState } from 'react';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const router = useRouter();
    const supabase = createClient();
    const [loading, setLoading] = useState(true);

    // MOVE HOOKS ABOVE CONDITIONAL RETURNS
    useEffect(() => {
        const checkUser = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session) {
                // If not logged in and not on login/register pages, redirect to login
                if (pathname !== '/admin/login' && pathname !== '/admin/register') {
                    router.push('/admin/login');
                }
            } else {
                // If logged in and on login/register pages, redirect to dashboard
                if (pathname === '/admin/login' || pathname === '/admin/register') {
                    router.push('/admin');
                }
            }
            setLoading(false);
        };
        checkUser();
    }, [router, supabase, pathname]);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push('/admin/login');
    };

    // If we are on login or register page, render children directly without layout
    if (pathname === '/admin/login' || pathname === '/admin/register') {
        return <>{children}</>;
    }

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center bg-neutral-50">Loading...</div>;
    }

    const navigation = [
        { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
        { name: 'Students', href: '/admin/students', icon: GraduationCap },
        { name: 'Professionals', href: '/admin/professionals', icon: Briefcase },
        { name: 'Enterprise', href: '/admin/enterprise', icon: Building2 },
        { name: 'Content', href: '/admin/content', icon: FileText },
        { name: 'Settings', href: '/admin/settings', icon: Settings },
    ];

    return (
        <div className="min-h-screen bg-neutral-50 flex">
            {/* Sidebar */}
            <div className="hidden md:flex md:w-64 md:flex-col fixed inset-y-0 z-50 bg-navy-900 text-white">
                <div className="flex-1 flex flex-col min-h-0">
                    <div className="flex items-center h-16 flex-shrink-0 px-4 bg-navy-950">
                        <span className="text-xl font-bold text-teal-400">AIC Admin</span>
                    </div>
                    <div className="flex-1 flex flex-col overflow-y-auto">
                        <nav className="flex-1 px-2 py-4 space-y-1">
                            {navigation.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        className={`
                      group flex items-center px-2 py-2 text-sm font-medium rounded-md
                      ${isActive
                                                ? 'bg-navy-800 text-white'
                                                : 'text-neutral-300 hover:bg-navy-800 hover:text-white'}
                    `}
                                    >
                                        <item.icon
                                            className={`mr-3 flex-shrink-0 h-6 w-6 ${isActive ? 'text-teal-400' : 'text-neutral-400 group-hover:text-neutral-300'
                                                }`}
                                            aria-hidden="true"
                                        />
                                        {item.name}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>
                    <div className="flex-shrink-0 flex border-t border-navy-800 p-4">
                        <button
                            onClick={handleLogout}
                            className="flex-shrink-0 w-full group block"
                        >
                            <div className="flex items-center">
                                <LogOut className="inline-block h-5 w-5 text-neutral-400 group-hover:text-neutral-300" />
                                <div className="ml-3">
                                    <p className="text-sm font-medium text-neutral-300 group-hover:text-white">Sign Out</p>
                                </div>
                            </div>
                        </button>
                    </div>
                </div>
            </div>

            {/* Main content */}
            <div className="flex flex-col flex-1 md:pl-64">
                <main className="flex-1 py-6 px-4 sm:px-6 lg:px-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
