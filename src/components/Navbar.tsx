"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isResourcesOpen, setIsResourcesOpen] = useState(false);
    const pathname = usePathname();

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'About', href: '/about' },
        { name: 'Framework', href: '/framework' },
        {
            name: 'Resources',
            href: '/resources',
            children: [
                { name: 'Use Cases', href: '/resources/use-cases' },
                { name: 'Whitepapers & Reports', href: '/resources/whitepapers' },
                { name: 'Tools & Templates', href: '/resources/tools' },
                { name: 'Webinars & Events', href: '/resources/events' },
                { name: 'Blog', href: '/resources/blog' },
            ]
        },
        { name: 'Contact', href: '/contact' },
    ];

    return (
        <nav className="fixed top-0 w-full z-50 bg-navy/95 backdrop-blur-sm border-b border-white/10 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex-shrink-0">
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="relative w-12 h-12 transition-transform group-hover:scale-105">
                                <Image
                                    src="/logo-v2.png"
                                    alt="AI Control Alliance Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-bold text-xl md:text-2xl tracking-tight text-white group-hover:text-teal transition leading-tight">
                                    AI Control Alliance
                                </span>
                                <span className="text-[0.65rem] md:text-xs text-gray-300 uppercase tracking-widest group-hover:text-white transition">
                                    Operationalizing AI Governance
                                </span>
                            </div>
                        </Link>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            {navLinks.map((link) => (
                                <div key={link.name} className="relative group">
                                    {link.children ? (
                                        <div
                                            className="relative"
                                            onMouseEnter={() => setIsResourcesOpen(true)}
                                            onMouseLeave={() => setIsResourcesOpen(false)}
                                        >
                                            <button
                                                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center gap-1 ${pathname.startsWith('/resources')
                                                    ? 'text-teal bg-white/10'
                                                    : 'text-gray-300 group-hover:text-white group-hover:bg-white/5'
                                                    }`}
                                            >
                                                {link.name}
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                </svg>
                                            </button>

                                            {/* Dropdown Menu */}
                                            <div className={`absolute left-0 mt-0 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none overflow-hidden transition-all duration-200 origin-top-left ${isResourcesOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}>
                                                <div className="py-1">
                                                    {link.children.map((child) => (
                                                        <Link
                                                            key={child.name}
                                                            href={child.href}
                                                            className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 hover:text-teal"
                                                        >
                                                            {child.name}
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <Link
                                            href={link.href}
                                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${pathname === link.href
                                                ? 'text-teal bg-white/10'
                                                : 'text-gray-300 hover:text-white hover:bg-white/5'
                                                }`}
                                        >
                                            {link.name}
                                        </Link>
                                    )}
                                </div>
                            ))}
                            <Link
                                href="/login"
                                className="bg-teal text-navy px-5 py-2.5 rounded-xl font-bold hover:bg-white transition shadow-lg hover:shadow-teal/20 transform hover:-translate-y-0.5"
                            >
                                Log In
                            </Link>
                        </div>
                    </div>
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
                        >
                            <span className="sr-only">Open main menu</span>
                            {!isOpen ? (
                                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            ) : (
                                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden bg-navy border-b border-gray-700">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navLinks.map((link) => (
                            <div key={link.name}>
                                {link.children ? (
                                    <>
                                        <button
                                            onClick={() => setIsResourcesOpen(!isResourcesOpen)}
                                            className={`w-full text-left block px-3 py-2 rounded-md text-base font-medium flex justify-between items-center ${pathname.startsWith('/resources')
                                                ? 'text-teal bg-gray-900'
                                                : 'text-gray-300 hover:text-white hover:bg-gray-700'
                                                }`}
                                        >
                                            {link.name}
                                            <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 transform transition-transform ${isResourcesOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </button>
                                        {isResourcesOpen && (
                                            <div className="pl-4 space-y-1">
                                                {link.children.map((child) => (
                                                    <Link
                                                        key={child.name}
                                                        href={child.href}
                                                        onClick={() => setIsOpen(false)}
                                                        className="block px-3 py-2 rounded-md text-sm font-medium text-gray-400 hover:text-white hover:bg-gray-800"
                                                    >
                                                        {child.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <Link
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        className={`block px-3 py-2 rounded-md text-base font-medium ${pathname === link.href
                                            ? 'text-teal bg-gray-900'
                                            : 'text-gray-300 hover:text-white hover:bg-gray-700'
                                            }`}
                                    >
                                        {link.name}
                                    </Link>
                                )}
                            </div>
                        ))}
                        <div className="pt-4 mt-2 border-t border-gray-700">
                            <Link
                                href="/login"
                                onClick={() => setIsOpen(false)}
                                className="block w-full text-center bg-teal text-navy px-4 py-3 rounded-xl font-bold hover:bg-white transition"
                            >
                                Log In
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
