"use client";
import React, { useState } from 'react';
import Link from 'next/link';

export default function ResourcesPage() {
    const [activeTab, setActiveTab] = useState('insights');

    const tabs = [
        { id: 'insights', label: 'Whitepapers & Reports', icon: '📊' },
        { id: 'toolkit', label: 'Tools & Templates', icon: '🛠️' },
        { id: 'events', label: 'Webinars & Events', icon: '📅' },
    ];

    const content = {
        insights: [
            {
                title: "State of AI Control 2024",
                type: "Whitepaper",
                desc: "A comprehensive analysis of the AI governance landscape, featuring survey results from 500+ enterprise leaders.",
                cta: "Download PDF"
            },
            {
                title: "The ROI of Responsible AI",
                type: "Report",
                desc: "Financial modeling and business case frameworks for investing in robust AI control mechanisms.",
                cta: "Read Report"
            },
            {
                title: "Global Regulatory Tracker",
                type: "Guide",
                desc: "Up-to-date mapping of AI regulations across EU, US, and APAC markets.",
                cta: "View Tracker"
            },
            {
                title: "Adversarial Defense 101",
                type: "Technical Guide",
                desc: "A primer for engineering teams on hardening models against prompt injection and evasion attacks.",
                cta: "Download Guide"
            }
        ],
        toolkit: [
            {
                title: "AI Acceptable Use Policy",
                type: "Template",
                desc: "A customizable policy template for outlining permitted and prohibited AI usage within your organization.",
                cta: "Get Template"
            },
            {
                title: "Risk Assessment Matrix",
                type: "Tool",
                desc: "Interactive spreadsheet for categorizing AI use cases by risk level (High, Medium, Low).",
                cta: "Download Tool"
            },
            {
                title: "Vendor Compliance Checklist",
                type: "Checklist",
                desc: "Standardized questions to vet third-party AI model providers and platforms.",
                cta: "Download Checklist"
            },
            {
                title: "Model Card Generator",
                type: "Tool",
                desc: "CLI tool to automatically generate standard model cards from your training metadata.",
                cta: "View on GitHub"
            }
        ],
        events: [
            {
                title: "Operationalizing EU AI Act",
                type: "Webinar",
                date: "Aug 15, 2025",
                desc: "Practical steps for compliance deadlines. Featuring guest speakers from the European Commission.",
                cta: "Watch Recording"
            },
            {
                title: "AI Control Summit 2025",
                type: "Event",
                date: "Nov 12-14, 2025",
                desc: "The annual conference for AI safety and governance professionals. San Francisco, CA.",
                cta: "Register Now"
            },
            {
                title: "Red Teaming Workshop",
                type: "Live Training",
                date: "Sept 05, 2025",
                desc: "Hands-on virtual workshop on identified LLM vulnerabilities. Limited spots available.",
                cta: "Join Waitlist"
            }
        ]
    };

    return (
        <main className="min-h-screen pt-20 bg-white">
            {/* Header */}
            <section className="bg-navy text-white py-20 px-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal/20 to-transparent pointer-events-none"></div>
                <div className="max-w-7xl mx-auto relative z-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-teal-200 inline-block">Knowledge Hub</h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
                        The definitive library for AI Control. specific resources to help you build, scale, and govern.
                    </p>
                    {/* Looking for Case Studies? */}
                    <div className="inline-block bg-white/10 rounded-full px-6 py-2 backdrop-blur-sm border border-white/20">
                        <span className="text-sm text-gray-300 mr-2">Looking for industry examples?</span>
                        <Link href="/use-cases" className="text-teal font-bold hover:text-white transition text-sm">
                            View Case Studies →
                        </Link>
                    </div>
                </div>
            </section>

            {/* Tabs */}
            <section className="pt-12 px-6 max-w-7xl mx-auto">
                <div className="flex flex-wrap justify-center gap-4 mb-16">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 ${activeTab === tab.id
                                    ? 'bg-navy text-white shadow-lg scale-105'
                                    : 'bg-white text-gray-600 border border-gray-200 hover:border-teal hover:text-teal'
                                }`}
                        >
                            <span>{tab.icon}</span>
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Content Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500 key={activeTab}">
                    {content[activeTab as keyof typeof content].map((item, index) => (
                        <div key={index} className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all group hover:-translate-y-1">
                            <div className="flex items-center justify-between mb-6">
                                <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${item.type === 'Whitepaper' ? 'bg-blue-50 text-blue-600' :
                                        item.type === 'Tool' ? 'bg-purple-50 text-purple-600' :
                                            item.type === 'Webinar' ? 'bg-orange-50 text-orange-600' :
                                                'bg-teal/10 text-teal'
                                    }`}>
                                    {item.type}
                                </span>
                                {(item as any).date && <span className="text-xs text-gray-400 font-semibold">{(item as any).date}</span>}
                            </div>

                            <h3 className="text-xl font-bold text-navy mb-3 group-hover:text-teal transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-gray-600 mb-8 leading-relaxed h-20 overflow-hidden text-ellipsis">
                                {item.desc}
                            </p>

                            <button className="flex items-center font-bold text-navy group-hover:text-teal transition-colors">
                                {item.cta}
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* Community CTA */}
            <section className="bg-gray-50 py-20 px-6 mb-20 rounded-3xl max-w-7xl mx-auto">
                <div className="text-center">
                    <h2 className="text-3xl font-bold mb-6 text-navy">Join the Community</h2>
                    <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                        Don't miss out on upcoming events and new tool releases. Join 5,000+ AI governance professionals on our newsletter.
                    </p>
                    <div className="flex max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="Enter your work email"
                            className="flex-1 px-6 py-3 rounded-l-full border border-gray-300 focus:outline-none focus:border-teal bg-white"
                        />
                        <button className="bg-navy text-white font-bold px-8 py-3 rounded-r-full hover:bg-teal transition">
                            Subscribe
                        </button>
                    </div>
                </div>
            </section>
        </main>
    );
}
