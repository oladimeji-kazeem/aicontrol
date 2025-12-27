'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase';
import { Users, Building2, BookOpen, Clock } from 'lucide-react';

export default function AdminDashboard() {
    const supabase = createClient();
    const [stats, setStats] = useState({
        students: 0,
        professionals: 0,
        enterprise: 0,
        pending: 0
    });

    useEffect(() => {
        const fetchStats = async () => {
            const { count: studentsCount } = await supabase.from('students').select('*', { count: 'exact', head: true });
            const { count: prosCount } = await supabase.from('professionals').select('*', { count: 'exact', head: true });
            const { count: entCount } = await supabase.from('enterprise_inquiries').select('*', { count: 'exact', head: true });

            // Assuming 'status' column exists, counting total pending
            const { count: pendingStudents } = await supabase.from('students').select('*', { count: 'exact', head: true }).eq('status', 'pending');
            const { count: pendingPros } = await supabase.from('professionals').select('*', { count: 'exact', head: true }).eq('status', 'pending');
            const { count: pendingEnt } = await supabase.from('enterprise_inquiries').select('*', { count: 'exact', head: true }).eq('status', 'pending');

            setStats({
                students: studentsCount || 0,
                professionals: prosCount || 0,
                enterprise: entCount || 0,
                pending: (pendingStudents || 0) + (pendingPros || 0) + (pendingEnt || 0)
            });
        };

        fetchStats();
    }, [supabase]);

    const statCards = [
        { name: 'Total Students', value: stats.students, icon: BookOpen, color: 'bg-blue-500' },
        { name: 'Total Professionals', value: stats.professionals, icon: Users, color: 'bg-green-500' },
        { name: 'Enterprise Inquiries', value: stats.enterprise, icon: Building2, color: 'bg-purple-500' },
        { name: 'Pending Review', value: stats.pending, icon: Clock, color: 'bg-yellow-500' },
    ];

    return (
        <div>
            <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {statCards.map((item) => (
                    <div key={item.name} className="relative overflow-hidden rounded-lg bg-white px-4 pt-5 pb-12 shadow sm:px-6 sm:pt-6">
                        <dt>
                            <div className={`absolute rounded-md p-3 ${item.color}`}>
                                <item.icon className="h-6 w-6 text-white" aria-hidden="true" />
                            </div>
                            <p className="ml-16 truncate text-sm font-medium text-gray-500">{item.name}</p>
                        </dt>
                        <dd className="ml-16 flex items-baseline pb-1 sm:pb-7">
                            <p className="text-2xl font-semibold text-gray-900">{item.value}</p>
                        </dd>
                    </div>
                ))}
            </div>

            <div className="mt-8">
                <h2 className="text-lg font-medium text-gray-900">Recent Activity</h2>
                <div className="mt-4 overflow-hidden rounded-lg bg-white shadow">
                    <div className="p-6 text-center text-gray-500">
                        Activity feed coming soon...
                    </div>
                </div>
            </div>
        </div>
    );
}
