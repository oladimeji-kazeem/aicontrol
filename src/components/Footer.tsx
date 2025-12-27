import Link from 'next/link';
import Image from 'next/image';
import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-navy text-white py-12 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
                <div>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="relative w-12 h-12">
                            <Image
                                src="/logo-v2.png"
                                alt="AI Control Alliance Logo"
                                fill
                                className="object-contain"
                            />
                        </div>
                        <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-teal-200 inline-block">
                            AI Control Alliance
                        </h3>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        The execution layer for Responsible AI. Ensuring compliance, trust, and resilience in AI systems through operational control.
                    </p>
                </div>

                <div>
                    <h4 className="text-lg font-bold text-teal mb-4">Quick Links</h4>
                    <ul className="space-y-2 text-sm text-gray-300">
                        <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
                        <li><Link href="/framework" className="hover:text-white transition">The Framework</Link></li>
                        <li><Link href="/resources" className="hover:text-white transition">Resources</Link></li>
                        <li><Link href="/use-cases" className="hover:text-white transition">Use Cases</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-lg font-bold text-teal mb-4">Resources</h4>
                    <ul className="space-y-2 text-sm text-gray-300">
                        <li><Link href="/resources" className="hover:text-white transition">Technical Guides</Link></li>
                        <li><Link href="/resources" className="hover:text-white transition">Policy Templates</Link></li>
                        <li><Link href="/resources" className="hover:text-white transition">Research Reports</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-lg font-bold text-teal mb-4">Contact</h4>
                    <ul className="space-y-2 text-sm text-gray-300">
                        <li>contact@ai-control-alliance.org</li>
                        <li>San Francisco, CA</li>
                        <li className="pt-4">
                            <Link href="/contact" className="bg-teal text-navy px-4 py-2 rounded font-bold hover:bg-white transition inline-block">
                                Get Involved
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} AI Control Alliance. All rights reserved.
            </div>
        </footer>
    );
}
