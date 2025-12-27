"use client";
import React, { useState } from 'react';

const EVENTS = [
    {
        title: "Operationalizing EU AI Act",
        type: "Webinar",
        status: "Upcoming",
        date: "Aug 15, 2025",
        desc: "Practical steps for compliance deadlines. Featuring guest speakers from the European Commission.",
        cta: "Register Free"
    },
    {
        title: "AI Control Summit 2025",
        type: "Conference",
        status: "Upcoming",
        date: "Nov 12-14, 2025",
        desc: "The annual conference for AI safety and governance professionals. San Francisco, CA.",
        cta: "Get Tickets"
    },
    {
        title: "Red Teaming Workshop",
        type: "Workshop",
        status: "Upcoming",
        date: "Sept 05, 2025",
        desc: "Hands-on virtual workshop on identified LLM vulnerabilities. Limited spots available.",
        cta: "Join Waitlist"
    },
    {
        title: "Generative AI Risks Overview",
        type: "Webinar",
        status: "Past",
        date: "June 10, 2025",
        desc: "A foundational overview of risks associated with large language models in enterprise.",
        cta: "Watch Recording"
    }
];

const STAGES = ["All", "Upcoming", "Past"];
const TYPES = ["All", "Webinar", "Conference", "Workshop"];

export default function EventsPage() {
    const [selectedStage, setSelectedStage] = useState("Upcoming");
    const [selectedType, setSelectedType] = useState("All");

    const filteredEvents = EVENTS.filter(event => {
        const matchStage = selectedStage === "All" || event.status === selectedStage;
        const matchType = selectedType === "All" || event.type === selectedType;
        return matchStage && matchType;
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
                    <h1 className="text-3xl md:text-5xl font-bold mb-6">Webinars & Events</h1>
                    <p className="text-gray-300 max-w-xl mx-auto">
                        Connect with the community and learn from experts in live sessions and recorded talks.
                    </p>
                </div>
            </section>

            {/* Filters */}
            <section className="py-10 px-6 border-b border-gray-200 bg-white sticky top-20 z-40 shadow-sm">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-6 justify-between items-center text-sm">
                    <div className="flex items-center gap-4 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
                        <span className="font-bold text-gray-700 whitespace-nowrap">Status:</span>
                        {STAGES.map(stage => (
                            <button
                                key={stage}
                                onClick={() => setSelectedStage(stage)}
                                className={`px-4 py-2 rounded-full border transition whitespace-nowrap ${selectedStage === stage
                                        ? 'bg-navy text-white border-navy'
                                        : 'bg-white text-gray-600 border-gray-200 hover:border-teal'
                                    }`}
                            >
                                {stage}
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="font-bold text-gray-700">Type:</span>
                        {TYPES.map(type => (
                            <button
                                key={type}
                                onClick={() => setSelectedType(type)}
                                className={`px-4 py-2 rounded-full border transition whitespace-nowrap ${selectedType === type
                                        ? 'bg-navy text-white border-navy'
                                        : 'bg-white text-gray-600 border-gray-200 hover:border-teal'
                                    }`}
                            >
                                {type}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Content Grid */}
            <section className="py-16 px-6 max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredEvents.map((item, index) => (
                        <div key={index} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all group hover:-translate-y-1 border border-gray-100 flex flex-col">
                            <div className="flex items-center justify-between mb-6">
                                <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${item.type === 'Webinar' ? 'bg-indigo-50 text-indigo-600' :
                                        item.type === 'Conference' ? 'bg-rose-50 text-rose-600' :
                                            'bg-teal/10 text-teal'
                                    }`}>
                                    {item.type}
                                </span>
                                <span className={`text-xs font-bold px-2 py-1 rounded ${item.status === 'Upcoming' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
                                    }`}>
                                    {item.status}
                                </span>
                            </div>

                            <div className="mb-4">
                                <div className="text-sm font-bold text-teal mb-1">{item.date}</div>
                                <h3 className="text-xl font-bold text-navy group-hover:text-teal transition-colors">
                                    {item.title}
                                </h3>
                            </div>

                            <p className="text-gray-600 mb-8 leading-relaxed flex-grow">
                                {item.desc}
                            </p>

                            <button className="w-full bg-navy text-white font-bold py-3 rounded-lg hover:bg-teal transition shadow-md">
                                {item.cta}
                            </button>
                        </div>
                    ))}
                </div>
                {filteredEvents.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-gray-500 text-lg">No events found matching your filters.</p>
                        <button
                            onClick={() => { setSelectedStage('All'); setSelectedType('All') }}
                            className="mt-4 text-teal font-bold hover:underline"
                        >
                            View All Events
                        </button>
                    </div>
                )}
            </section>
        </main>
    );
}
