"use client";
import React, { useState, useEffect } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import { createClient } from '@/lib/supabase';

const CATEGORIES = ["All", "Financial Services", "Healthcare", "Public Sector"];

export default function UseCasesPage() {
    return (
        <ProtectedRoute>
            <UseCasesContent />
        </ProtectedRoute>
    );
}

function UseCasesContent() {
    const [filter, setFilter] = useState("All");
    const [cases, setCases] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const supabase = createClient();

    useEffect(() => {
        const fetchCases = async () => {
            const { data } = await supabase
                .from('resources')
                .select('*')
                .eq('type', 'use-case');
            if (data) setCases(data);
            setLoading(false);
        };
        fetchCases();
    }, [supabase]);

    const filteredCases = filter === "All" ? cases : cases.filter(c => c.author === filter); // Assuming 'author' field holds category for now

    return (
        <main className="min-h-screen pt-20 bg-white">
            {/* Header */}
            <section className="bg-navy text-white py-16 px-6 text-center">
                <div className="max-w-4xl mx-auto">
                    <span className="bg-teal text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block">
                        Resources
                    </span>
                    <h1 className="text-3xl md:text-5xl font-bold mb-6">Case Studies</h1>
                    <p className="text-gray-300 max-w-2xl mx-auto leading-relaxed">
                        Real-world examples of organizations successfully implementing AI control frameworks.
                    </p>
                </div>
            </section>

            {/* Filters */}
            <section className="pt-16 px-6 max-w-7xl mx-auto">
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {/* Simplified filtering for now */}
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-6 py-2 rounded-full font-semibold transition-all ${filter === cat
                                ? 'bg-teal text-white shadow-md'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Case Studies Grid */}
                {loading ? <div className="text-center pb-20">Loading cases...</div> : (
                    <div className="grid gap-8 pb-20">
                        {filteredCases.map((study, index) => (
                            <div key={index} className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="flex flex-col md:flex-row gap-8">
                                    <div className="md:w-1/3">
                                        <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide mb-4 inline-block">
                                            {study.author}
                                        </span>
                                        <h2 className="text-2xl font-bold text-navy mb-4 leading-tight">
                                            {study.title}
                                        </h2>
                                    </div>
                                    <div className="md:w-2/3">
                                        <p className="text-gray-600 leading-relaxed mb-4">
                                            {study.summary}
                                        </p>
                                        <a href={study.url} className="text-teal font-bold hover:underline">Read Full Case Study</a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}
