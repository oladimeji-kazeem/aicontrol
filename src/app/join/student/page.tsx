"use client";
import React, { useState, useEffect, useRef } from 'react';

// Common majors list for autocomplete
const COMMON_MAJORS = [
    "Computer Science", "Artificial Intelligence", "Data Science", "Machine Learning",
    "Robotics", "Software Engineering", "Cybersecurity", "Information Systems",
    "Public Policy", "Political Science", "Law", "Ethics", "Philosophy",
    "Business Administration", "Economics", "Finance", "Marketing",
    "Psychology", "Cognitive Science", "Sociology", "Mathematics",
    "Physics", "Statistics", "Biology", "Bioinformatics", "Medicine", "Healthcare Management"
];

// List of Countries
const COUNTRIES = [
    "United States", "United Kingdom", "Canada", "Australia", "Germany", "France", "Japan", "China", "India", "Brazil",
    "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Argentina", "Armenia", "Austria", "Azerbaijan",
    "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia",
    "Bosnia and Herzegovina", "Botswana", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cambodia", "Cameroon",
    "Cape Verde", "Central African Republic", "Chad", "Chile", "Colombia", "Comoros", "Congo", "Costa Rica", "Croatia",
    "Cuba", "Cyprus", "Czech Republic", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "East Timor", "Ecuador",
    "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Ethiopia", "Fiji", "Finland", "Gabon", "Gambia",
    "Georgia", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guyana", "Haiti", "Honduras", "Hungary", "Iceland",
    "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Ivory Coast", "Jamaica", "Jordan", "Kazakhstan", "Kenya",
    "Kiribati", "Korea, North", "Korea, South", "Kosovo", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho",
    "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Macedonia", "Madagascar", "Malawi", "Malaysia",
    "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova",
    "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands",
    "New Zealand", "Nicaragua", "Niger", "Nigeria", "Norway", "Oman", "Pakistan", "Palau", "Panama", "Papua New Guinea",
    "Paraguay", "Peru", "Philippines", "Poland", "Portugal", "Qatar", "Romania", "Russia", "Rwanda", "Saint Kitts and Nevis",
    "Saint Lucia", "Saint Vincent", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia",
    "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa",
    "Spain", "Sri Lanka", "Sudan", "Suriname", "Swaziland", "Sweden", "Switzerland", "Syria", "Taiwan", "Tajikistan",
    "Tanzania", "Thailand", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu",
    "Uganda", "Ukraine", "United Arab Emirates", "Uruguay", "Uzbekistan", "Vanuatu", "Vatican City", "Venezuela",
    "Vietnam", "Yemen", "Zambia", "Zimbabwe"
];

// Study Levels
const STUDY_LEVELS = [
    "Undergraduate", "Masters", "PhD", "Post-Doc", "Bootcamp/Certification", "Other"
];

// Areas of Interest
const AREAS_OF_INTEREST = [
    "Risk Management",
    "Governance Frameworks",
    "Technical Implementation",
    "Policy Development",
    "Compliance",
    "Research & Development"
];

interface UniversitySuggestion {
    name: string;
    country: string;
}

export default function StudentApplicationPage() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '', // University Email
        personalEmail: '',
        university: '',
        country: '',
        studyLevel: '',
        major: '',
        graduationYear: '',
        interest: '',
        areasOfInterest: [] as string[]
    });

    // Autocomplete states
    const [uniSuggestions, setUniSuggestions] = useState<UniversitySuggestion[]>([]);
    const [majorSuggestions, setMajorSuggestions] = useState<string[]>([]);
    const [showUniDropdown, setShowUniDropdown] = useState(false);
    const [showMajorDropdown, setShowMajorDropdown] = useState(false);
    const uniWrapperRef = useRef<HTMLDivElement>(null);
    const majorWrapperRef = useRef<HTMLDivElement>(null);

    // Close dropdowns when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (uniWrapperRef.current && !uniWrapperRef.current.contains(event.target as Node)) {
                setShowUniDropdown(false);
            }
            if (majorWrapperRef.current && !majorWrapperRef.current.contains(event.target as Node)) {
                setShowMajorDropdown(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });

        if (name === 'university') {
            if (value.length > 2) {
                // Debounced fetch for University
                const timer = setTimeout(() => {
                    fetch(`http://universities.hipolabs.com/search?name=${value}`)
                        .then(res => res.json())
                        .then(data => {
                            // API returns objects with 'name' and 'country'
                            const suggestions = data.slice(0, 5).map((u: any) => ({ name: u.name, country: u.country }));
                            setUniSuggestions(suggestions);
                            setShowUniDropdown(true);
                        })
                        .catch(err => console.error("Error fetching universities", err));
                }, 300);
                return () => clearTimeout(timer);
            } else {
                setUniSuggestions([]);
                setShowUniDropdown(false);
            }
        }

        if (name === 'major') {
            if (value.length > 0) {
                const matches = COMMON_MAJORS.filter(m => m.toLowerCase().includes(value.toLowerCase()));
                setMajorSuggestions(matches);
                setShowMajorDropdown(true);
            } else {
                setShowMajorDropdown(false);
            }
        }
    };

    const handleInterestToggle = (area: string) => {
        setFormData(prev => {
            const current = prev.areasOfInterest;
            if (current.includes(area)) {
                return { ...prev, areasOfInterest: current.filter(a => a !== area) };
            } else {
                return { ...prev, areasOfInterest: [...current, area] };
            }
        });
    };

    const handleSelectUni = (uni: UniversitySuggestion) => {
        setFormData(prev => ({
            ...prev,
            university: uni.name,
            country: uni.country // Auto-select country
        }));
        setShowUniDropdown(false);
    };

    const handleSelectMajor = (major: string) => {
        setFormData(prev => ({ ...prev, major: major }));
        setShowMajorDropdown(false);
    };

    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");
        setErrorMessage("");

        // Prepare data matching Pydantic model
        const payload = {
            first_name: formData.firstName,
            last_name: formData.lastName,
            university_email: formData.email,
            personal_email: formData.personalEmail,
            university: formData.university,
            country: formData.country,
            study_level: formData.studyLevel,
            major: formData.major,
            graduation_year: formData.graduationYear,
            interests: formData.areasOfInterest,
            goals: formData.interest
        };

        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/join/student`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.detail || "Submission failed");
            }

            setStatus("success");
            // Optional: Redirect or clear form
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
                    <h1 className="text-3xl md:text-5xl font-bold mb-4">Student Access</h1>
                    <p className="text-gray-300 max-w-xl mx-auto">
                        Join the next generation of AI Control leaders. Apply now for access to our community, events, and learning resources.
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
                            Thank you for applying to the AI Control Alliance. We will review your application and get back to you at <strong>{formData.email}</strong> shortly.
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
                                <label className="block text-sm font-bold text-gray-700 mb-2">University Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-teal bg-white"
                                    placeholder="you@university.edu"
                                    required
                                />
                                <p className="text-xs text-gray-500 mt-1">Please use your .edu email.</p>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Personal Email</label>
                                <input
                                    type="email"
                                    name="personalEmail"
                                    value={formData.personalEmail}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-teal bg-white"
                                    placeholder="you@gmail.com"
                                    required
                                />
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold text-navy mb-8 border-b border-gray-100 pb-4">Academic Information</h2>

                        <div className="grid md:grid-cols-2 gap-6 mb-6">
                            <div className="relative" ref={uniWrapperRef}>
                                <label className="block text-sm font-bold text-gray-700 mb-2">University / Institution</label>
                                <input
                                    type="text"
                                    name="university"
                                    value={formData.university}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-teal bg-white"
                                    placeholder="Start typing to search..."
                                    autoComplete="off"
                                    required
                                />
                                {/* University Autocomplete Dropdown */}
                                {showUniDropdown && uniSuggestions.length > 0 && (
                                    <ul className="absolute z-10 w-full bg-white border border-gray-200 mt-1 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                                        {uniSuggestions.map((uni, idx) => (
                                            <li
                                                key={idx}
                                                onClick={() => handleSelectUni(uni)}
                                                className="px-4 py-3 hover:bg-gray-50 cursor-pointer text-sm text-gray-700 border-b border-gray-50 last:border-0 flex justify-between items-center"
                                            >
                                                <span className="font-semibold">{uni.name}</span>
                                                <span className="text-xs text-gray-500">{uni.country}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Country</label>
                                <select
                                    name="country"
                                    value={formData.country}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-teal bg-white"
                                    required
                                >
                                    <option value="">Select Country</option>
                                    {COUNTRIES.map((c) => (
                                        <option key={c} value={c}>{c}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-3 gap-6 mb-8">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Level of Study</label>
                                <select
                                    name="studyLevel"
                                    value={formData.studyLevel}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-teal bg-white"
                                    required
                                >
                                    <option value="">Select Level</option>
                                    {STUDY_LEVELS.map((lvl) => (
                                        <option key={lvl} value={lvl}>{lvl}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="relative" ref={majorWrapperRef}>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Major</label>
                                <input
                                    type="text"
                                    name="major"
                                    value={formData.major}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-teal bg-white"
                                    placeholder="Start typing..."
                                    autoComplete="off"
                                    required
                                />
                                {/* Major Autocomplete Dropdown */}
                                {showMajorDropdown && majorSuggestions.length > 0 && (
                                    <ul className="absolute z-10 w-full bg-white border border-gray-200 mt-1 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                                        {majorSuggestions.map((major, idx) => (
                                            <li
                                                key={idx}
                                                onClick={() => handleSelectMajor(major)}
                                                className="px-4 py-3 hover:bg-gray-50 cursor-pointer text-sm text-gray-700 border-b border-gray-50 last:border-0"
                                            >
                                                {major}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Graduation Year</label>
                                <select
                                    name="graduationYear"
                                    value={formData.graduationYear}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-teal bg-white"
                                    required
                                >
                                    <option value="">Select Year</option>
                                    <option value="2025">2025</option>
                                    <option value="2026">2026</option>
                                    <option value="2027">2027</option>
                                    <option value="2028">2028+</option>
                                </select>
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold text-navy mb-8 border-b border-gray-100 pb-4">Statement of Interest</h2>

                        <div className="mb-8">
                            <label className="block text-sm font-bold text-gray-700 mb-4">Areas of Interest (Select all that apply)</label>
                            <div className="grid md:grid-cols-2 gap-4 mb-6">
                                {AREAS_OF_INTEREST.map((area) => (
                                    <div key={area} className="flex items-center">
                                        <input
                                            type="checkbox"
                                            id={area}
                                            value={area}
                                            checked={formData.areasOfInterest.includes(area)}
                                            onChange={() => handleInterestToggle(area)}
                                            className="w-5 h-5 text-teal rounded focus:ring-teal border-gray-300 cursor-pointer"
                                        />
                                        <label htmlFor={area} className="ml-3 text-sm text-gray-700 cursor-pointer select-none">
                                            {area}
                                        </label>
                                    </div>
                                ))}
                            </div>

                            <label className="block text-sm font-bold text-gray-700 mb-2">Why do you want to join the AI Control Alliance?</label>
                            <textarea
                                name="interest"
                                value={formData.interest}
                                onChange={handleChange}
                                rows={4}
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-teal bg-white"
                                placeholder="Briefly describe your goals..."
                                required
                            ></textarea>
                        </div>

                        <div className="flex items-center mb-8">
                            <input type="checkbox" className="w-5 h-5 text-teal rounded focus:ring-teal border-gray-300" required />
                            <span className="ml-3 text-sm text-gray-600">
                                I certify that I am currently enrolled in an accredited academic institution.
                            </span>
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'loading'}
                            className={`w-full bg-teal text-white font-bold py-4 rounded-xl hover:bg-teal-600 transition shadow-lg transform hover:-translate-y-1 ${status === 'loading' ? 'opacity-70 cursor-wait' : ''}`}
                        >
                            {status === 'loading' ? 'Submitting Application...' : 'Submit Application'}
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
