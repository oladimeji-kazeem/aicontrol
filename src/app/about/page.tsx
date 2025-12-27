import React from 'react';

export default function AboutPage() {
    return (
        <main className="min-h-screen pt-20 bg-white">
            {/* Header */}
            <section className="bg-navy text-white py-16 px-6 relative overflow-hidden text-center">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-teal/10 skew-x-12 opacity-50"></div>
                <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-teal-200 inline-block">About the AI Control Alliance</h1>
                    <p className="text-xl text-teal max-w-2xl text-center">Ensuring Responsible AI is more than just a promise.</p>
                </div>
            </section>

            {/* Our Story */}
            {/* Our Story */}
            <section className="py-20 px-6 max-w-4xl mx-auto text-center">
                <h2 className="text-3xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-navy to-teal-600 inline-block">Our Story</h2>
                <div className="text-justify px-4 md:px-0">
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                        The AI Control Alliance was founded on a simple but crucial insight: <span className="font-semibold text-navy">responsible AI requires more than good intentions; it requires operational control mechanisms that work in the real world.</span>
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                        While principles and policies are essential, they are not enough to prevent bias, ensure explainability, or secure AI systems against adversarial attacks in production environments. We bridged the gap between high-level governance and engineering reality by defining the "Execution Layer" of Responsible AI.
                    </p>
                </div>
            </section>

            {/* Values & Vision */}
            <section className="py-20 px-6 bg-gray-50">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
                    <div>
                        <h2 className="text-3xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-navy to-teal-600 inline-block">Our Vision</h2>
                        <p className="text-lg text-gray-700">
                            A future where AI system operates with embedded safeguards, transparent decision-making, and measurable accountability; making responsible AI the default, not the exception.
                        </p>

                        <div className="mt-12">
                            <h3 className="text-xl font-bold text-navy mb-6">Strategic Roadmap</h3>
                            <div className="space-y-8 relative pl-8 border-l-2 border-teal/20">
                                {[
                                    { year: "2025 - 2026", goal: "Establish AI Control frameworks in finance, healthcare, Professional Services and Manufacturing sectors." },
                                    { year: "2026 - 2028", goal: "Scale to government and critical infrastructure applications." },
                                    { year: "2028+", goal: "Global standards for AI operational control and governance." }
                                ].map((item, i) => (
                                    <div key={i} className="relative">
                                        <span className="absolute -left-[39px] top-1 w-5 h-5 rounded-full border-4 border-white bg-teal shadow-sm"></span>
                                        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
                                            <span className="text-teal font-bold text-sm block mb-1">{item.year}</span>
                                            <p className="text-gray-700 font-medium">{item.goal}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-navy to-teal-600 inline-block">Our Values</h2>
                        <p className="text-gray-700 mb-6">
                            These core principles guide everything we do as we work to make AI systems more trustworthy and accountable.
                        </p>
                        <ul className="space-y-4">
                            {[
                                { title: "Mission-Driven", desc: "We bridge the gap between AI governance policies and practical implementation, making responsible AI operational rather than aspirational." },
                                { title: "Collaborative", desc: "Building cross-industry partnerships that unite regulators, technologists, and business leaders in creating shared AI control solutions." },
                                { title: "Innovation-Focused", desc: "Developing cutting-edge frameworks and tools that make AI control accessible, measurable, and enforceable across industries." },
                                { title: "Global Impact", desc: "Working towards a future where AI systems operate safely, fairly, and transparently across all sectors of society." }
                            ].map((val, i) => (
                                <li key={i} className="flex items-start">
                                    <span className="bg-teal text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1 text-sm font-bold flex-shrink-0">✓</span>
                                    <span><strong className="text-navy">{val.title}:</strong> <span className="text-gray-600">{val.desc}</span></span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>


            {/* Our Leadership Team */}
            <section className="py-20 px-6 bg-white">
                <div className="max-w-7xl mx-auto text-center">
                    <h2 className="text-3xl font-bold mb-12 bg-clip-text text-transparent bg-gradient-to-r from-navy to-teal-600 inline-block">Our Leadership Team</h2>

                    <div className="grid md:grid-cols-4 gap-8">
                        {[
                            { name: "Oladimeji Kazeem", title: "Founder & CEO", initials: "OK", bio: "A reknowned AI policy advisor and strategist with over 20 years of experience in the AI industry." },
                            { name: "Eniye Ambakederemo", title: "Director of Operations", initials: "EA", bio: "An AI Strategist with 20+ years in public sector, and organization governance and compliance." },
                            { name: "Nelson Robinson", title: "Head of Policy", initials: "NR", bio: "Legal expert specializing in international technology regulation." },
                            { name: "Dr. Michael O'Connor", title: "Director of Research", initials: "MO", bio: "PhD in Machine Learning Robustness from MIT." }
                        ].map((lead, i) => (
                            <div key={i} className="group p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                                <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-navy to-teal flex items-center justify-center shadow-lg group-hover:shadow-teal/20 transition">
                                    <span className="text-3xl font-bold text-white tracking-widest">{lead.initials}</span>
                                </div>
                                <h3 className="text-xl font-bold text-navy mb-1">{lead.name}</h3>
                                <p className="text-teal font-semibold text-sm mb-3 uppercase tracking-wider">{lead.title}</p>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {lead.bio}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Join Our Mission */}
            <section className="py-20 px-6 max-w-5xl mx-auto text-center">
                <div className="bg-navy p-12 rounded-2xl shadow-xl relative overflow-hidden">
                    <div className="absolute -top-24 -left-24 w-64 h-64 bg-teal rounded-full opacity-20 blur-3xl"></div>
                    <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-teal rounded-full opacity-20 blur-3xl"></div>

                    <h2 className="text-3xl md:text-4xl font-bold mb-6 relative z-10 bg-clip-text text-transparent bg-gradient-to-r from-white to-teal-200 inline-block">Join Our Mission</h2>
                    <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto relative z-10">
                        Whether you are an enterprise looking to secure your AI stack, or a policymaker seeking practical enforcement standards, the AI Control Alliance is your partner.
                    </p>
                    <div className="flex flex-col md:flex-row gap-6 justify-center relative z-10">
                        <button className="bg-teal text-white font-bold py-4 px-10 rounded-full hover:bg-opacity-90 transition shadow-lg">
                            Become a Member
                        </button>
                        <button className="bg-transparent border-2 border-white text-white font-bold py-4 px-10 rounded-full hover:bg-white hover:text-navy transition shadow-lg">
                            Partner With Us
                        </button>
                    </div>
                </div>
            </section>
        </main>
    );
}
