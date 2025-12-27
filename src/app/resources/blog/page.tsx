"use client";
import React, { useState } from 'react';

const BLOG_POSTS = [
    {
        title: "The Future of AI Auditing",
        category: "Policy",
        author: "Sarah Johnson",
        date: "July 12, 2025",
        desc: "Why third-party audits are becoming the gold standard for enterprise AI deployment.",
        readTime: "5 min read"
    },
    {
        title: "Implementing Guardrails with LangChain",
        category: "Technical",
        author: "David Chen",
        date: "July 08, 2025",
        desc: "A code-heavy tutorial on integrating safety checks into your RAG pipelines.",
        readTime: "12 min read"
    },
    {
        title: "Community Spotlight: Innovators in Safety",
        category: "Community",
        author: "AI Control Team",
        date: "June 25, 2025",
        desc: "Highlighting three startups that are building impressive tooling for the safety stack.",
        readTime: "4 min read"
    },
    {
        title: "What the new US Exec Order means for you",
        category: "Policy",
        author: "Sarah Johnson",
        date: "June 15, 2025",
        desc: "Breaking down the key compliance requirements from the latest White House directive.",
        readTime: "8 min read"
    }
];

const CATEGORIES = ["All", "Policy", "Technical", "Community"];

export default function BlogPage() {
    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredPosts = BLOG_POSTS.filter(post => {
        return selectedCategory === "All" || post.category === selectedCategory;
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
                    <h1 className="text-3xl md:text-5xl font-bold mb-6">Blog & Insights</h1>
                    <p className="text-gray-300 max-w-xl mx-auto">
                        Latest updates, tutorials, and thought leadership from the AI Control Alliance team.
                    </p>
                </div>
            </section>

            {/* Filters */}
            <section className="py-10 px-6 border-b border-gray-200 bg-white sticky top-20 z-40 shadow-sm">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-6 justify-between items-center text-sm">
                    <div className="flex items-center gap-4 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
                        <span className="font-bold text-gray-700 whitespace-nowrap">Category:</span>
                        {CATEGORIES.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-4 py-2 rounded-full border transition whitespace-nowrap ${selectedCategory === cat
                                        ? 'bg-navy text-white border-navy'
                                        : 'bg-white text-gray-600 border-gray-200 hover:border-teal'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Content Grid */}
            <section className="py-16 px-6 max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredPosts.map((item, index) => (
                        <article key={index} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group hover:-translate-y-1 border border-gray-100 flex flex-col">
                            <div className="h-48 bg-gray-200 relative">
                                {/* Placeholder for blog image */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-navy/80 to-teal/80 flex items-center justify-center text-white font-bold text-xl p-6 text-center">
                                    {item.title}
                                </div>
                            </div>
                            <div className="p-8 flex flex-col flex-grow">
                                <div className="flex items-center gap-3 text-xs font-bold text-gray-500 mb-4">
                                    <span className="text-teal uppercase tracking-wider">{item.category}</span>
                                    <span>•</span>
                                    <span>{item.date}</span>
                                </div>

                                <h3 className="text-xl font-bold text-navy mb-3 group-hover:text-teal transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-gray-600 mb-6 leading-relaxed line-clamp-3">
                                    {item.desc}
                                </p>

                                <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-navy text-white flex items-center justify-center text-xs font-bold">
                                            {item.author.charAt(0)}
                                        </div>
                                        <span className="text-xs text-gray-600 font-semibold">{item.author}</span>
                                    </div>
                                    <span className="text-xs text-gray-400">{item.readTime}</span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    );
}
