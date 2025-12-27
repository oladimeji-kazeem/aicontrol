"use client";
import React, { useState } from 'react';

export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        // Simulate API call
    };

    return (
        <main className="min-h-screen pt-20 bg-gray-50">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 min-h-[calc(100vh-80px)]">
                {/* Left Info */}
                <div className="bg-navy text-white p-12 md:p-24 flex flex-col justify-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-teal-200 inline-block">Let's Build Responsible AI Together.</h1>
                    <p className="text-xl text-gray-300 mb-12">
                        Contact us to access our framework, join the alliance, or request a consultation.
                    </p>
                    <div className="space-y-6">
                        <div className="flex items-center">
                            <span className="text-teal mr-4 text-xl">✉️</span>
                            <span>contact@ai-control-alliance.org</span>
                        </div>
                        <div className="flex items-center">
                            <span className="text-teal mr-4 text-xl">📍</span>
                            <span>Global Headquarters, San Francisco, CA</span>
                        </div>
                    </div>
                </div>

                {/* Right Form */}
                <div className="bg-white p-12 md:p-24 flex flex-col justify-center">
                    {!submitted ? (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                <input type="text" id="name" required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal focus:border-transparent outline-none transition" placeholder="John Doe" />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Work Email</label>
                                <input type="email" id="email" required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal focus:border-transparent outline-none transition" placeholder="john@company.com" />
                            </div>
                            <div>
                                <label htmlFor="interest" className="block text-sm font-medium text-gray-700 mb-2">I am interested in...</label>
                                <select id="interest" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal focus:border-transparent outline-none transition">
                                    <option>Membership</option>
                                    <option>Framework Access</option>
                                    <option>Consultation</option>
                                    <option>Media Inquiry</option>
                                </select>
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal focus:border-transparent outline-none transition" placeholder="Tell us about your needs..."></textarea>
                            </div>
                            <button type="submit" className="w-full bg-teal text-white font-bold py-4 rounded-lg hover:bg-opacity-90 transition shadow-lg">
                                Send Message
                            </button>
                        </form>
                    ) : (
                        <div className="text-center">
                            <div className="w-20 h-20 bg-teal/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                <span className="text-teal text-4xl">✓</span>
                            </div>
                            <h2 className="text-2xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-navy to-teal-600 inline-block">Message Sent!</h2>
                            <p className="text-gray-600">Thank you for reaching out. A member of our team will get back to you shortly.</p>
                            <button onClick={() => setSubmitted(false)} className="mt-8 text-teal font-medium hover:text-navy">Send another message</button>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
