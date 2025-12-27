"use client";
import React, { useState } from 'react';

const ORG_SIZES = [
    "1-50 employees",
    "51-200 employees",
    "201-1000 employees",
    "1000-5000 employees",
    "5000+ employees"
];

const INDUSTRIES = [
    "Financial Services",
    "Healthcare & Life Sciences",
    "Technology & Software",
    "Government & Public Sector",
    "Energy & Utilities",
    "Manufacturing",
    "Retail & E-commerce",
    "Education",
    "Legal & Professional Services",
    "Other"
];

export default function EnterpriseApplicationPage() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        jobTitle: '',
        workEmail: '',
        organization: '',
        industry: '',
        orgSize: '',
        needs: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");
        setErrorMessage("");

        const payload = {
            first_name: formData.firstName,
            last_name: formData.lastName,
            work_email: formData.workEmail,
            job_title: formData.jobTitle,
            organization: formData.organization,
            org_size: formData.orgSize,
            industry: formData.industry,
            needs: formData.needs
        };

        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/join/enterprise`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.detail || "Submission failed");
            }

            setStatus("success");
        } catch (error: any) {
            console.error("Submission Error:", error);
            setStatus("error");
            setErrorMessage(error.message);
        }
    };

    return (
        <main className="min-h-screen pt-20 bg-gray-50">
            {/* Header */}
            <section className="bg-navy text-white py-16 px-6 text-center">
                <div className="max-w-4xl mx-auto">
                    <span className="bg-teal text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block">
                        Enterprise Solutions
                    </span>
                    <h1 className="text-3xl md:text-5xl font-bold mb-4">Contact Sales</h1>
                    <p className="text-gray-300 max-w-xl mx-auto">
                        Scale AI control across your organization. Let's discuss your governance needs and implementation goals.
                    </p>
                </div>
            </section>

            {/* Application Form */}
            <section className="py-20 px-6 max-w-3xl mx-auto">
                {status === "success" ? (
                    <div className="bg-white rounded-2xl shadow-xl p-12 border border-teal/20 text-center animate-in fade-in zoom-in duration-500">
                        <div className="w-20 h-20 bg-teal/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-10 h-10 text-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h2 className="text-3xl font-bold text-navy mb-4">Inquiry Sent!</h2>
                        <p className="text-gray-600 mb-8 max-w-md mx-auto">
                            Thank you for contacting our Enterprise Sales team. We have received your inquiry and will respond to <strong>{formData.workEmail}</strong> within 1 business day.
                        </p>
                        <button
                            onClick={() => window.location.href = '/'}
                            className="bg-navy text-white font-bold py-3 px-8 rounded-lg hover:bg-navy/90 transition"
                        >
                            Return Home
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100">
                        <h2 className="text-2xl font-bold text-navy mb-8 border-b border-gray-100 pb-4">Contact Information</h2>

                        {status === "error" && (
                            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 flex items-center gap-2">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                {errorMessage}
                            </div>
                        )}

                        <div className="grid md:grid-cols-2 gap-6 mb-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">First Name</label>
                                <input
                                    type="text"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-teal bg-white"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Last Name</label>
                                <input
                                    type="text"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-teal bg-white"
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6 mb-8">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Work Email</label>
                                <input
                                    type="email"
                                    name="workEmail"
                                    value={formData.workEmail}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-teal bg-white"
                                    placeholder="name@company.com"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Job Title</label>
                                <input
                                    type="text"
                                    name="jobTitle"
                                    value={formData.jobTitle}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-teal bg-white"
                                    required
                                />
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold text-navy mb-8 border-b border-gray-100 pb-4">Organization Details</h2>

                        <div className="mb-6">
                            <label className="block text-sm font-bold text-gray-700 mb-2">Organization Name</label>
                            <input
                                type="text"
                                name="organization"
                                value={formData.organization}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-teal bg-white"
                                required
                            />
                        </div>

                        <div className="grid md:grid-cols-2 gap-6 mb-8">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Company Size</label>
                                <select
                                    name="orgSize"
                                    value={formData.orgSize}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-teal bg-white"
                                    required
                                >
                                    <option value="">Select Size</option>
                                    {ORG_SIZES.map((size) => (
                                        <option key={size} value={size}>{size}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Industry</label>
                                <select
                                    name="industry"
                                    value={formData.industry}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-teal bg-white"
                                    required
                                >
                                    <option value="">Select Industry</option>
                                    {INDUSTRIES.map((ind) => (
                                        <option key={ind} value={ind}>{ind}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold text-navy mb-8 border-b border-gray-100 pb-4">Message</h2>

                        <div className="mb-8">
                            <label className="block text-sm font-bold text-gray-700 mb-2">How can we help you?</label>
                            <textarea
                                name="needs"
                                value={formData.needs}
                                onChange={handleChange}
                                rows={4}
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-teal bg-white"
                                placeholder="Tell us about your AI governance goals, current challenges, or specific services you are interested in..."
                                required
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'loading'}
                            className={`w-full bg-navy text-white font-bold py-4 rounded-xl hover:bg-teal transition shadow-lg transform hover:-translate-y-1 ${status === 'loading' ? 'opacity-70 cursor-wait' : ''}`}
                        >
                            {status === 'loading' ? 'Sending Inquiry...' : 'Contact Enterprise Sales'}
                        </button>
                        <p className="text-center text-xs text-gray-500 mt-4">
                            By submitting this form, you agree to our <a href="#" className="underline">Terms of Service</a> and <a href="#" className="underline">Privacy Policy</a>.
                        </p>
                    </form>
                )}
            </section>
        </main>
    );
}
