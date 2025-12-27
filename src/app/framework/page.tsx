import React from 'react';
import Image from 'next/image';
import FrameworkTabs from '@/components/FrameworkTabs';
import { pillars } from '@/data/pillars';

export default function FrameworkPage() {
    return (
        <main className="min-h-screen pt-20 bg-white">
            {/* Header */}
            <section className="bg-navy text-white py-16 px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-teal-200 inline-block">The AI Control Framework</h1>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-10">
                        A comprehensive, practical framework for embedding operational controls into every stage of your AI lifecycle. Transform your AI governance from policy documents to enforceable reality.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="bg-teal text-white font-bold py-4 px-8 rounded-full hover:bg-teal-600 transition shadow-lg shadow-teal/20">
                            Download Framework
                        </button>
                        <button className="bg-transparent border-2 border-white text-white font-bold py-4 px-8 rounded-full hover:bg-white hover:text-navy transition">
                            Schedule Call
                        </button>
                    </div>
                </div>
            </section>

            {/* Framework Summary Cards */}
            <section className="py-12 px-6 max-w-[1400px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {pillars.map((pillar) => (
                        <div key={pillar.id} className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center hover:shadow-lg transition-shadow duration-300">
                            <div className="w-20 h-20 bg-teal/10 rounded-2xl flex items-center justify-center mb-6 border border-teal/20">
                                <div className="relative w-12 h-12">
                                    <Image
                                        src={pillar.icon}
                                        alt={pillar.title}
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-navy mb-4 leading-tight">{pillar.title}</h3>
                            <p className="text-sm text-gray-500 leading-relaxed max-w-[200px]">
                                {pillar.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="py-20 px-6 max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-navy to-teal-600 inline-block pb-1">
                        Framework Deep Dive
                    </h2>
                </div>
                <FrameworkTabs />
            </section>

            {/* Implementation Roadmap */}
            <section className="py-20 px-6 max-w-7xl mx-auto border-t border-gray-100">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-navy to-teal-600 inline-block pb-1">
                        Implementation Roadmap
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
                    {/* Connector Line (Desktop Only) */}
                    <div className="hidden md:block absolute top-12 left-[12%] right-[12%] h-0.5 bg-gray-200 -z-10"></div>

                    {[
                        { step: 1, title: "Assessment & Planning", time: "2-4 weeks", desc: "Evaluate current AI governance maturity and identify control gaps." },
                        { step: 2, title: "Framework Design", time: "4-6 weeks", desc: "Customize the five-pillar framework to your organizational context." },
                        { step: 3, title: "Pilot Implementation", time: "8-12 weeks", desc: "Deploy controls for a specific AI use case or business unit." },
                        { step: 4, title: "Scale & Optimize", time: "Ongoing", desc: "Roll out across organization and continuously improve controls." }
                    ].map((item, index) => (
                        <div key={index} className="bg-white border border-gray-100 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow relative">
                            <div className="flex justify-between items-start mb-6">
                                <div className="w-12 h-12 rounded-full bg-teal text-white flex items-center justify-center font-bold text-xl shadow-md">
                                    {item.step}
                                </div>
                                <span className="text-xs font-semibold bg-gray-100 text-gray-600 py-1 px-3 rounded-full">
                                    {item.time}
                                </span>
                            </div>
                            <h3 className="text-lg font-bold text-navy mb-3">{item.title}</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>


            {/* Framework Benefits */}
            <section className="py-20 px-6 max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-navy to-teal-600 inline-block pb-1">
                        Framework Benefits
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        {
                            title: "Reduced Risk",
                            desc: "Proactive identification and mitigation of AI-related risks before they impact your business",
                            icon: (
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            )
                        },
                        {
                            title: "Regulatory Compliance",
                            desc: "Evidence-based compliance with GDPR, NIST AI RMF, and industry-specific regulations",
                            icon: (
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            )
                        },
                        {
                            title: "Stakeholder Trust",
                            desc: "Increased confidence from customers, regulators, and partners through transparent AI operations",
                            icon: (
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            )
                        },
                        {
                            title: "Operational Excellence",
                            desc: "Streamlined AI governance processes that integrate seamlessly with existing workflows",
                            icon: (
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            )
                        }
                    ].map((item, index) => (
                        <div key={index} className="bg-white border border-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow text-center flex flex-col items-center group">
                            <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center mb-6 border border-teal/10 group-hover:bg-teal group-hover:border-teal transition-colors">
                                <div className="group-hover:text-white transition-colors">
                                    {item.icon}
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-navy mb-4">{item.title}</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="bg-gray-50 py-20 text-center px-4">
                <div className="max-w-4xl mx-auto">
                    <h3 className="text-3xl md:text-4xl font-bold text-navy mb-6">Ready to Implement AI Control?</h3>
                    <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                        Join organizations worldwide who are transforming their AI governance from policy to practice with our proven framework.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="bg-teal text-white font-bold py-4 px-10 rounded-full hover:bg-teal-600 transition shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                            Get the Framework
                        </button>
                        <button className="bg-navy text-white font-bold py-4 px-10 rounded-full hover:bg-opacity-90 transition shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                            Book Consultation
                        </button>
                    </div>
                </div>
            </section>
        </main >
    );
}
