import React from 'react';
import Link from 'next/link';

export default function JoinPage() {
    return (
        <main className="min-h-screen pt-20 bg-white">
            {/* Header */}
            <section className="bg-navy text-white py-20 px-6 relative overflow-hidden text-center">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal/20 to-transparent pointer-events-none"></div>
                <div className="max-w-4xl mx-auto relative z-10">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-teal-200 inline-block">
                        Join the Alliance
                    </h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
                        Choose the membership path that matches your role in the AI ecosystem. From students to global enterprises, we have a place for you.
                    </p>
                </div>
            </section>

            {/* Membership Tiers */}
            <section className="py-20 px-6 max-w-7xl mx-auto">
                <div className="grid md:grid-cols-3 gap-8">
                    {/* Student Tier */}
                    <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all group flex flex-col relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-teal"></div>
                        <div className="mb-6">
                            <h2 className="text-2xl font-bold text-navy mb-2">Student</h2>
                            <p className="text-gray-500 text-sm">For the future of AI Safety</p>
                        </div>
                        <div className="mb-8">
                            <p className="text-gray-600 leading-relaxed mb-4">
                                Gain foundational knowledge and connect with mentors in the field of AI governance and control.
                            </p>
                            <ul className="space-y-3 text-sm text-gray-700">
                                <li className="flex items-start"><span className="text-teal mr-2 font-bold">✓</span> Access to Student Community Discord</li>
                                <li className="flex items-start"><span className="text-teal mr-2 font-bold">✓</span> Free access to Intro Webinars</li>
                                <li className="flex items-start"><span className="text-teal mr-2 font-bold">✓</span> 50% discount on Basic Certification</li>
                                <li className="flex items-start"><span className="text-teal mr-2 font-bold">✓</span> Mentorship matching</li>
                            </ul>
                        </div>
                        <div className="mt-auto">
                            <Link
                                href="/join/student"
                                className="block w-full text-center bg-gray-50 text-navy font-bold py-3 rounded-lg border border-gray-200 hover:bg-teal hover:text-white hover:border-teal transition"
                            >
                                Apply as Student
                            </Link>
                        </div>
                    </div>

                    {/* Professional Tier */}
                    <div className="bg-navy text-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all group flex flex-col relative transform md:-translate-y-4 border border-teal/20">
                        <div className="absolute top-0 right-0 bg-teal text-navy text-xs font-bold px-3 py-1 rounded-bl-lg">POPULAR</div>
                        <div className="mb-6">
                            <h2 className="text-2xl font-bold text-white mb-2">Professional</h2>
                            <p className="text-gray-300 text-sm">For practitioners & researchers</p>
                        </div>
                        <div className="mb-8">
                            <p className="text-gray-300 leading-relaxed mb-4">
                                Deepen your expertise, contribute to standards, and advance your career in Responsible AI.
                            </p>
                            <ul className="space-y-3 text-sm text-gray-200">
                                <li className="flex items-start"><span className="text-teal mr-2 font-bold">✓</span> Full access to Knowledge Hub</li>
                                <li className="flex items-start"><span className="text-teal mr-2 font-bold">✓</span> Voting rights in Working Groups</li>
                                <li className="flex items-start"><span className="text-teal mr-2 font-bold">✓</span> Professional Directory Listing</li>
                                <li className="flex items-start"><span className="text-teal mr-2 font-bold">✓</span> "AI Control Pro" Digital Badge</li>
                            </ul>
                        </div>
                        <div className="mt-auto">
                            <Link
                                href="/join/professional"
                                className="block w-full text-center bg-teal text-white font-bold py-3 rounded-lg hover:bg-white hover:text-navy transition shadow-lg"
                            >
                                Apply as Professional
                            </Link>
                        </div>
                    </div>

                    {/* Enterprise Tier */}
                    <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all group flex flex-col relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-navy"></div>
                        <div className="mb-6">
                            <h2 className="text-2xl font-bold text-navy mb-2">Enterprise</h2>
                            <p className="text-gray-500 text-sm">For organizations at scale</p>
                        </div>
                        <div className="mb-8">
                            <p className="text-gray-600 leading-relaxed mb-4">
                                Operationalize AI control across your organization with tailored support and audit readiness.
                            </p>
                            <ul className="space-y-3 text-sm text-gray-700">
                                <li className="flex items-start"><span className="text-teal mr-2 font-bold">✓</span> Custom Implementation Roadmap</li>
                                <li className="flex items-start"><span className="text-teal mr-2 font-bold">✓</span> On-demand Expert Consultation</li>
                                <li className="flex items-start"><span className="text-teal mr-2 font-bold">✓</span> Private Corporate Training</li>
                                <li className="flex items-start"><span className="text-teal mr-2 font-bold">✓</span> Audit Readiness Assessment</li>
                            </ul>
                        </div>
                        <div className="mt-auto">
                            <Link
                                href="/join/enterprise"
                                className="block w-full text-center bg-navy text-white font-bold py-3 rounded-lg hover:bg-teal hover:border-teal transition"
                            >
                                Contact Sales
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Application Process */}
            <section className="bg-gray-50 py-20 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-bold text-navy mb-12">How It Works</h2>
                    <div className="grid md:grid-cols-3 gap-8 text-left">
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-full bg-teal text-white flex items-center justify-center font-bold flex-shrink-0">1</div>
                            <div>
                                <h3 className="font-bold text-navy mb-2">Submit Application</h3>
                                <p className="text-sm text-gray-600">Fill out the form for your chosen tier. We review all applications to ensure alignment with our mission.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-full bg-teal text-white flex items-center justify-center font-bold flex-shrink-0">2</div>
                            <div>
                                <h3 className="font-bold text-navy mb-2">Verification</h3>
                                <p className="text-sm text-gray-600">For Professionals and Enterprises, we verify credentials and organizational commitment.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-full bg-teal text-white flex items-center justify-center font-bold flex-shrink-0">3</div>
                            <div>
                                <h3 className="font-bold text-navy mb-2">Onboarding</h3>
                                <p className="text-sm text-gray-600">Get instant access to the portal, welcome kit, and community channels.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
