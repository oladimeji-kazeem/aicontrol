import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="min-h-screen font-sans text-navy">
      {/* Hero Section */}
      <section className="bg-navy text-white min-h-[90vh] flex flex-col items-center justify-center text-center relative overflow-hidden pt-20">
        {/* Hero Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-bg.png"
            alt="AI Control Network Background"
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/40 via-navy/60 to-navy"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-navy/30 via-transparent to-navy/30"></div>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 z-10 relative bg-clip-text text-transparent bg-gradient-to-r from-white via-teal-100 to-teal drop-shadow-sm">
          AI Control Alliance
        </h1>
        <p className="text-xl md:text-2xl lg:text-3xl max-w-4xl text-gray-200 mb-6 z-10 relative font-light leading-relaxed">
          The Execution Layer for Responsible AI.
        </p>
        <p className="text-lg md:text-xl max-w-3xl text-gray-300 mb-10 z-10 relative leading-relaxed">
          The conversation around Responsible AI has gained global momentum. Yet one crucial dimension remains underexplored — <span className="text-white font-bold">AI Control</span>. Without robust controls, Responsible AI remains more of an aspiration than an operational reality.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 z-10 relative">
          <Link
            href="/join"
            className="bg-teal text-white font-bold py-4 px-10 rounded-lg hover:bg-teal-500 transition shadow-lg shadow-teal/30 backdrop-blur-sm border border-white/10 text-lg text-center"
          >
            Get Started
          </Link>
          <button className="border-2 border-teal text-teal font-bold py-4 px-10 rounded-lg hover:bg-teal/10 transition backdrop-blur-sm text-lg">
            Learn More
          </button>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 px-6 md:px-12 lg:px-24 bg-white relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-navy to-teal-600 inline-block pb-1">The Missing Dimension of Responsible AI</h2>
          <p className="text-lg leading-relaxed text-gray-700 mb-6">
            The conversation around Responsible AI has gained global momentum. Governments, regulators, and organizations are investing heavily in frameworks to ensure AI is ethical, explainable, transparent, and fair. Yet, as much as these frameworks have advanced, one crucial dimension remains underexplored — <strong className="text-navy">AI Control</strong>.
          </p>
          <p className="text-lg leading-relaxed text-gray-700">
            While AI Governance sets principles and AI Risk Management identifies threats, AI Control is the execution layer that ensures compliance, trust, and resilience in practice. Without robust controls, Responsible AI remains more of an aspiration than an operational reality.
          </p>
        </div>
      </section>



      {/* What Is AI Control? */}
      <section className="py-20 px-6 md:px-12 lg:px-24 bg-navy text-white relative overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/analytics-dashboard.png"
            alt="AI Analytics Dashboard"
            fill
            className="object-cover opacity-10 blur-sm"
          />
          <div className="absolute inset-0 bg-navy/80"></div>
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white to-teal-200">What Is AI Control?</h2>
          <blockquote className="text-2xl md:text-3xl font-light italic text-teal mb-12">
            “The structured, continuous process of embedding safeguards, monitoring mechanisms, and corrective actions into every stage of the AI lifecycle — from data collection to model deployment and retirement.”
          </blockquote>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Operational", desc: "Integrated into workflows, not just policy documents." },
              { title: "Preventive", desc: "Stops harm before it occurs." },
              { title: "Auditable", desc: "Creates evidence trails for regulators and stakeholders." },
              { title: "Adaptive", desc: "Evolves as threats, regulations, and technologies change." },
            ].map((item, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/10 hover:bg-white/20 transition duration-300">
                <h3 className="text-xl font-bold mb-2 text-teal">{item.title}</h3>
                <p className="text-gray-300 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Control vs Governance */}
      <section className="py-20 px-6 md:px-12 lg:px-24 bg-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 bg-clip-text text-transparent bg-gradient-to-r from-navy to-teal-600 pb-1">AI Control vs AI Governance</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-50 rounded-xl">
              <div className="text-4xl mb-4">📜</div>
              <h3 className="text-xl font-bold text-navy mb-2">AI Governance</h3>
              <p className="text-gray-600 mb-4">Defines what should be done (principles, ethics, oversight).</p>
              <div className="text-sm font-semibold text-teal uppercase tracking-wide">The Policy</div>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl">
              <div className="text-4xl mb-4">⚠️</div>
              <h3 className="text-xl font-bold text-navy mb-2">AI Risk Management</h3>
              <p className="text-gray-600 mb-4">Identifies what could go wrong (risks, threats, vulnerabilities).</p>
              <div className="text-sm font-semibold text-teal uppercase tracking-wide">The Analysis</div>
            </div>
            <div className="p-6 bg-navy rounded-xl shadow-xl transform scale-105 border-2 border-teal">
              <div className="text-4xl mb-4">⚙️</div>
              <h3 className="text-xl font-bold text-white mb-2">AI Control</h3>
              <p className="text-gray-300 mb-4">Ensures things are done right (mechanisms, controls, processes).</p>
              <div className="text-sm font-bold text-teal uppercase tracking-wide">The Action</div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Pillars of AI Control using Icons */}
      <section className="py-20 px-6 md:px-12 lg:px-24 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-navy to-teal-600 pb-1">The 5 Pillars of AI Control</h2>
          <div className="grid md:grid-cols-5 gap-8">
            {[
              { title: "Data Controls", icon: "/icons/icon-data.png", desc: "Lineage, privacy, and bias mitigation mechanisms." },
              { title: "Model Controls", icon: "/icons/icon-model.png", desc: "Robustness testing, explainability, and drift monitoring." },
              { title: "Process Controls", icon: "/icons/icon-process.png", desc: "Approval workflows and role-based access." },
              { title: "Operational Controls", icon: "/icons/icon-ops.png", desc: "Continuous monitoring and incident response." },
              { title: "Compliance Controls", icon: "/icons/icon-compliance.png", desc: "Automated auditing and regulatory mapping." }
            ].map((pillar, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className="w-24 h-24 mb-6 relative transition-transform duration-300 group-hover:scale-110">
                  <Image
                    src={pillar.icon}
                    alt={pillar.title}
                    fill
                    className="object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-navy mb-2">{pillar.title}</h3>
                <p className="text-sm text-gray-600">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why AI Control Matters */}
      <section id="why-ai-control-matters" className="py-20 px-6 md:px-12 lg:px-24 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-navy to-teal-600 pb-1">Why AI Control Matters</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                AI is no longer confined to research labs; it drives financial decisions, medical diagnoses, pensions management, and even national security. The risks are not just technical but systemic and societal.
              </p>
              <ul className="space-y-6">
                {[
                  { title: "Bias & Discrimination", desc: "Unfair lending or hiring practices." },
                  { title: "Lack of Explainability", desc: "Regulators and customers lose trust." },
                  { title: "Data Misuse", desc: "GDPR, HIPAA, pension regulation violations." },
                  { title: "Adversarial Vulnerabilities", desc: "Fraud, misdiagnosis, security breaches." }
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="bg-white p-2 rounded-lg shadow-sm mr-4 text-teal">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-navy text-lg">{item.title}</h3>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col items-center">
              <div className="relative w-full aspect-square max-w-md mb-8">
                <Image
                  src="/images/control-shield.png"
                  alt="AI Security Shield Concept"
                  fill
                  className="object-contain drop-shadow-2xl"
                />
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 relative z-10 -mt-12 backdrop-blur-md bg-white/95">
                <h3 className="text-xl font-bold mb-4 text-teal">Operational Reality</h3>
                <p className="text-gray-600 italic">
                  "Traditional governance frameworks highlight these risks, but without control mechanisms embedded at the process, system, and organizational levels, they remain checklists — not safeguards."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section >

      {/* Use Cases */}
      < section className="py-20 px-6 md:px-12 lg:px-24 bg-white" >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-navy to-teal pb-1">Industry Use Cases</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { industry: "Pensions & Finance", text: "Prevent biased credit scoring, ensure transparency in member fund allocations, and detect anomalies in fraud." },
              { industry: "Healthcare", text: "Guarantee AI diagnostic tools comply with medical standards and are auditable for patient safety." },
              { industry: "Government & Regulation", text: "Enable regulators to not just issue principles but demand evidence of controls in practice." },
            ].map((uc, i) => (
              <div key={i} className="bg-gray-50 p-8 rounded-2xl">
                <h3 className="text-xl font-bold text-navy mb-4 border-b-2 border-teal pb-2 inline-block">{uc.industry}</h3>
                <p className="text-gray-700">{uc.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section >

      {/* Join the Movement - Operational Reality */}
      < section className="py-24 px-6 md:px-12 lg:px-24 bg-gradient-to-br from-navy to-teal-900 text-white text-center border-b border-white/10" >
        <div className="max-w-5xl mx-auto">
          <div className="inline-block px-4 py-1 rounded-full bg-teal/20 text-teal text-sm font-semibold mb-6 border border-teal/30">
            ✦ Join the Movement
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Make AI Control Reality?
          </h2>

          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            The AI Control Alliance brings together industry leaders, regulators, and technologists to transform Responsible AI from aspiration to operational reality. Together, we create the control fabric that makes AI truly trustworthy.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-20">
            <button className="bg-teal text-white font-bold py-4 px-8 rounded-lg hover:bg-teal-600 transition shadow-lg shadow-teal/20 w-full sm:w-auto">
              Join the Alliance
            </button>
            <button className="bg-white text-navy font-bold py-4 px-8 rounded-lg hover:bg-gray-100 transition shadow-lg w-full sm:w-auto border border-gray-200">
              Download Framework
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-12 text-center border-t border-white/10 pt-12">
            {[
              { title: "Collaborative", desc: "Cross-industry partnerships for shared solutions" },
              { title: "Practical", desc: "Real-world implementation guides and tools" },
              { title: "Enforceable", desc: "Evidence-based controls for regulatory compliance" }
            ].map((item, i) => (
              <div key={i}>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section >
    </main >
  );
}
