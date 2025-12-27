"use client";

import React, { useState } from 'react';
import Image from 'next/image';

import { pillars } from '@/data/pillars';

export default function FrameworkTabs() {
    const [activeTabId, setActiveTabId] = useState(1);

    const activePillar = pillars.find(p => p.id === activeTabId) || pillars[0];

    return (
        <div className="w-full font-sans">
            {/* Tabs Layout: Horizontal List */}
            <div className="flex flex-col md:flex-row bg-gray-100/50 rounded-t-xl overflow-hidden border-b border-gray-200">
                {pillars.map((pillar) => (
                    <button
                        key={pillar.id}
                        onClick={() => setActiveTabId(pillar.id)}
                        className={`flex-1 py-4 px-2 text-sm md:text-base font-medium transition-all duration-200 text-center relative flex items-center justify-center gap-2
              ${activeTabId === pillar.id
                                ? 'bg-white text-navy font-bold shadow-[0_-2px_10px_rgba(0,0,0,0.05)] z-10'
                                : 'text-gray-500 hover:text-navy hover:bg-gray-200/50'
                            }
            `}
                    >
                        {/* Top Border for Active State */}
                        {activeTabId === pillar.id && (
                            <div className="absolute top-0 left-0 right-0 h-1 bg-teal"></div>
                        )}

                        {/* Tab Icon */}
                        <div className={`relative w-5 h-5 transition-all duration-200 ${activeTabId === pillar.id ? 'opacity-100' : 'opacity-50 grayscale'}`}>
                            <Image
                                src={pillar.icon}
                                alt=""
                                fill
                                className="object-contain"
                            />
                        </div>

                        <span>
                            {pillar.title.split(' ')[0]} {/* Show just first word on small screens if needed, or full title */}
                            <span className="hidden lg:inline"> {pillar.title.split(' ').slice(1).join(' ')}</span>
                        </span>
                    </button>
                ))}
            </div>

            {/* Main Content Area */}
            <div className="bg-white rounded-b-xl shadow-lg border border-gray-100 p-8 md:p-12 min-h-[500px]">

                {/* Header: Icon & Title */}
                <div className="flex items-start gap-6 mb-10">
                    <div className="w-20 h-20 relative flex-shrink-0 bg-teal/10 rounded-2xl flex items-center justify-center border border-teal/20">
                        <div className="relative w-12 h-12">
                            <Image
                                src={activePillar.icon}
                                alt={activePillar.title}
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold text-navy mb-2">{activePillar.title}</h2>
                        <p className="text-gray-500 text-lg">{activePillar.desc}</p>
                    </div>
                </div>

                {/* Section: Overview */}
                <div className="mb-12">
                    <h3 className="text-xl font-bold text-navy mb-4">Overview</h3>
                    <p className="text-gray-600 leading-relaxed text-lg">
                        {activePillar.overview}
                    </p>
                </div>

                {/* Section: Grid Layout */}
                <div className="grid md:grid-cols-2 gap-12">

                    {/* Column 1: Key Mechanisms */}
                    <div>
                        <h3 className="text-xl font-bold text-navy mb-6">Key Mechanisms</h3>
                        <ul className="space-y-4">
                            {activePillar.mechanisms.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-3">
                                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-teal/10 flex items-center justify-center mt-0.5">
                                        <svg className="w-4 h-4 text-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                    </div>
                                    <span className="text-gray-700">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 2: Implementation Steps */}
                    <div>
                        <h3 className="text-xl font-bold text-navy mb-6">Implementation Steps</h3>
                        <ul className="space-y-4">
                            {activePillar.implementationSteps.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-3">
                                    <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center mt-0.5">
                                        <svg className="w-5 h-5 text-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                                        </svg>
                                    </div>
                                    <span className="text-gray-700">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

            </div>
        </div>
    );
}
