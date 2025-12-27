"use client";
import React, { useState } from 'react';

// Areas of Expertise
const AREAS_OF_EXPERTISE = [
    "Risk Management",
    "Governance Frameworks",
    "Technical Implementation",
    "Policy Development",
    "Compliance",
    "Research & Development",
    "Ethics & Safety",
    "Auditing"
];

const EXPERIENCE_LEVELS = [
    "0-2 years",
    "3-5 years",
    "5-10 years",
    "10+ years"
];

export default function ProfessionalApplicationPage() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        organization: '',
        jobTitle: '',
        linkedinUrl: '',
        experienceLevel: '',
        areasOfExpertise: [] as string[],
        bio: '',
        agreement: false
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleExpertiseToggle = (area: string) => {
        setFormData(prev => {
            const current = prev.areasOfExpertise;
            if (current.includes(area)) {
                return { ...prev, areasOfExpertise: current.filter(a => a !== area) };
            } else {
                return { ...prev, areasOfExpertise: [...current, area] };
            }
        });
    };

    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.checked });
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
            email: formData.email,
            phone: formData.phone || null,
            organization: formData.organization,
            job_title: formData.jobTitle,
            linkedin_url: formData.linkedinUrl || null,
            experience_level: formData.experienceLevel,
            expertise: formData.areasOfExpertise,
            bio: formData.bio
        };

        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/join/professional`, {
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
                        Membership Application
                    </span>
                    <h1 className="text-3xl md:text-5xl font-bold mb-4">Professional Access</h1>
                    <p className="text-gray-300 max-w-xl mx-auto">
                        Connect with peers, contribute to standards, and advance your career in Responsible AI.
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
                        <h2 className="text-3xl font-bold text-navy mb-4">Application Received!</h2>
                        <p className="text-gray-600 mb-8 max-w-md mx-auto">
                            Thank you for your interest in joining the AI Control Alliance as a Professional Member. We will review your profile and contact you at <strong>{formData.email}</strong> shortly.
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
                        <h2 className="text-2xl font-bold text-navy mb-8 border-b border-gray-100 pb-4">Personal Details</h2>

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
                                <label className="block text-sm font-bold text-gray-700 mb-2">Professional Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-teal bg-white"
                                    placeholder="name@company.com"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-teal bg-white"
                                    placeholder="+1 (555) 000-0000"
                                />
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold text-navy mb-8 border-b border-gray-100 pb-4">Professional Profile</h2>

                        <div className="grid md:grid-cols-2 gap-6 mb-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Current Organization</label>
                                <input
                                    type="text"
                                    name="organization"
                                    value={formData.organization}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-teal bg-white"
                                    placeholder="Company / Institution"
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

                        <div className="grid md:grid-cols-2 gap-6 mb-8">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">LinkedIn Profile URL</label>
                                <input
                                    type="url"
                                    name="linkedinUrl"
                                    value={formData.linkedinUrl}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-teal bg-white"
                                    placeholder="https://linkedin.com/in/..."
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Years of Relevant Experience</label>
                                <select
                                    name="experienceLevel"
                                    value={formData.experienceLevel}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-teal bg-white"
                                    required
                                >
                                    <option value="">Select Range</option>
                                    {EXPERIENCE_LEVELS.map((lvl) => (
                                        <option key={lvl} value={lvl}>{lvl}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold text-navy mb-8 border-b border-gray-100 pb-4">Expertise & Goals</h2>

                        <div className="mb-8">
                            <label className="block text-sm font-bold text-gray-700 mb-4">Areas of Expertise (Select all that apply)</label>
                            <div className="grid md:grid-cols-2 gap-4 mb-6">
                                {AREAS_OF_EXPERTISE.map((area) => (
                                    <div key={area} className="flex items-center">
                                        <input
                                            type="checkbox"
                                            id={area}
                                            value={area}
                                            checked={formData.areasOfExpertise.includes(area)}
                                            onChange={() => handleExpertiseToggle(area)}
                                            className="w-5 h-5 text-teal rounded focus:ring-teal border-gray-300 cursor-pointer"
                                        />
                                        <label htmlFor={area} className="ml-3 text-sm text-gray-700 cursor-pointer select-none">
                                            {area}
                                        </label>
                                    </div>
                                ))}
                            </div>

                            <label className="block text-sm font-bold text-gray-700 mb-2">Professional Bio & Goals</label>
                            <textarea
                                name="bio"
                                value={formData.bio}
                                onChange={handleChange}
                                rows={4}
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-teal bg-white"
                                placeholder="Briefly describe your background and what you hope to achieve with the Alliance..."
                                required
                            ></textarea>
                        </div>

                        <div className="flex items-start mb-8">
                            <input
                                type="checkbox"
                                name="agreement"
                                checked={formData.agreement}
                                onChange={handleCheckboxChange}
                                className="w-5 h-5 mt-1 text-teal rounded focus:ring-teal border-gray-300"
                                required
                            />
                            <span className="ml-3 text-sm text-gray-600">
                                I agree to abide by the AI Control Alliance <a href="#" className="underline">Code of Professional Conduct</a>.
                            </span>
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'loading'}
                            className={`w-full bg-teal text-white font-bold py-4 rounded-xl hover:bg-teal-600 transition shadow-lg transform hover:-translate-y-1 ${status === 'loading' ? 'opacity-70 cursor-wait' : ''}`}
                        >
                            {status === 'loading' ? 'Submitting Application...' : 'Submit Professional Application'}
                        </button>
                        <p className="text-center text-xs text-gray-500 mt-4">
                            By applying, you agree to our <a href="#" className="underline">Terms of Service</a> and <a href="#" className="underline">Privacy Policy</a>.
                        </p>
                    </form>
                )}
            </section>
        </main>
    );
}
