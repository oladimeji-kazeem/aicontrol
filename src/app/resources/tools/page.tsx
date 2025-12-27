"use client";
import React, { useState, useEffect } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import { createClient } from '@/lib/supabase';

// Static categories for now, but content dominates from DB
const CATEGORIES = ["All", "Template", "Tool", "Checklist"];
const ACCESS_LEVELS = ["All", "Free", "Members Only"];

export default function ToolsPage() {
    return (
        <ProtectedRoute>
            <ToolsContent />
        </ProtectedRoute>
    );
}

function ToolsContent() {
    const [tools, setTools] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedAccess, setSelectedAccess] = useState("All");
    const supabase = createClient();

    useEffect(() => {
        const fetchTools = async () => {
            const { data } = await supabase
                .from('resources')
                .select('*')
                .eq('type', 'tool');

            if (data) setTools(data);
            setLoading(false);
        };
        fetchTools();
    }, [supabase]);

    const filteredTools = tools.filter(tool => {
        // Simple mapping if db doesn't have category/access columns yet
        // For now assuming all fetched are 'Tool' type, but let's allow basic filtering if we add more columns later
        return true;
    });

    return (
        <main className="min-h-screen pt-20 bg-gray-50">
            {/* Header */}
            <section className="bg-navy text-white py-16 px-6 relative overflow-hidden text-center">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal/20 to-transparent pointer-events-none"></div>
                <div className="max-w-4xl mx-auto relative z-10">
                    <span className="bg-teal/20 text-teal text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block border border-teal/30">
                        Resources
                    </span>
                    <h1 className="text-3xl md:text-5xl font-bold mb-6">Tools & Templates</h1>
                    <p className="text-gray-300 max-w-xl mx-auto">
                        Practical assets to accelerate your implementation of AI control measures.
                    </p>
                </div>
            </section>

            {/* Content Grid */}
            <section className="py-16 px-6 max-w-7xl mx-auto">
                {loading ? (
                    <div className="text-center py-20">Loading tools...</div>
                ) : filteredTools.length === 0 ? (
                    <div className="text-center py-20 text-gray-500">No tools found. Please check back later.</div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredTools.map((item, index) => (
                            <div key={index} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all group hover:-translate-y-1 border border-gray-100 flex flex-col">
                                <div className="flex items-center justify-between mb-6">
                                    <span className="text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider bg-purple-50 text-purple-600">
                                        {item.type}
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold text-navy mb-3 group-hover:text-teal transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-gray-600 mb-8 leading-relaxed flex-grow">
                                    {item.summary}
                                </p>

                                <a href={item.url} target="_blank" rel="noreferrer" className="flex items-center font-bold text-navy group-hover:text-teal transition-colors mt-auto">
                                    Access Resource
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </a>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}
