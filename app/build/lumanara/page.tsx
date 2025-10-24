'use client';

import { useEffect, useState } from 'react';

export default function LumanaraPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'individual'>('individual');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
          }
        });
      },
      { threshold: 0.1 }
    );

    const animatedElements = document.querySelectorAll('.scroll-animate');
    animatedElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const models = [
    {
      name: 'TinyLlama 1.1B',
      params: '1.1B',
      ram: '≤ 4 GB',
      gpu: 'CPU Only',
      speed: 'Very Fast',
      primaryUse: 'Mobile chatbots & IoT',
      license: 'Apache 2.0',
      bestFor: [
        'Chatbots on mobile devices',
        'Quick text summarization',
        'Simple Q&A systems',
        'On-device voice assistants',
        'IoT smart home controllers'
      ],
      strengths: [
        'Extremely lightweight',
        'Runs on CPU only',
        'Fast inference speed',
        'Low memory footprint'
      ]
    },
    {
      name: 'Phi-3 Mini',
      params: '3.8B',
      ram: '4-6 GB',
      gpu: 'CPU / Optional GPU',
      speed: 'Fast',
      primaryUse: 'Simple scripts & emails',
      license: 'MIT',
      bestFor: [
        'Code generation for simple scripts',
        'Email drafting and editing',
        'Meeting notes summarization',
        'Personal knowledge management',
        'Educational tutoring'
      ],
      strengths: [
        'Microsoft-backed quality',
        'Excellent reasoning for size',
        'Good at following instructions',
        'Balanced speed/quality'
      ]
    },
    {
      name: 'Orca 2 (3B)',
      params: '3B',
      ram: '4-6 GB',
      gpu: 'CPU / Optional GPU',
      speed: 'Fast',
      primaryUse: 'Logical reasoning tasks',
      license: 'Microsoft Research',
      bestFor: [
        'Logical reasoning tasks',
        'Step-by-step problem solving',
        'Educational content creation',
        'Data analysis queries',
        'Research assistance'
      ],
      strengths: [
        'Strong reasoning capabilities',
        'Good at breaking down problems',
        'Efficient inference',
        'Trained on high-quality data'
      ]
    },
    {
      name: 'StableLM 2 1.6B',
      params: '1.6B',
      ram: '≤ 4 GB',
      gpu: 'CPU Only',
      speed: 'Very Fast',
      primaryUse: 'Creative writing',
      license: 'CC BY-SA 4.0',
      bestFor: [
        'Creative writing prompts',
        'Social media content',
        'Basic coding tasks',
        'Language translation',
        'Text classification'
      ],
      strengths: [
        'Open-source friendly',
        'Good multilingual support',
        'Fast response times',
        'Easy to fine-tune'
      ]
    }
  ];

  return (
    <div className="relative bg-black min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50">
        <a href="/build" className="block">
          <div className="bg-gradient-to-br from-black via-slate-950 to-black backdrop-blur-3xl rounded-[2.5rem] px-8 py-4 shadow-2xl border border-white/5 hover:border-white/10 transition-all duration-700">
            <span className="font-[var(--font-inter)] font-medium text-lg tracking-wider text-white">
              ← Back to Build
            </span>
          </div>
        </a>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-8 py-32 pb-40">
        {/* Header */}
        <div className="text-center mb-24 mt-16">
          <h1 className="font-[var(--font-raleway)] font-extralight text-[clamp(4rem,12vw,8rem)] text-transparent bg-gradient-to-r from-purple-400 via-purple-300 to-purple-500 bg-clip-text mb-8 tracking-[0.1em] leading-[0.9]">
            LUMANARA
          </h1>
          <div className="h-px w-48 bg-gradient-to-r from-transparent via-purple-500 to-transparent mx-auto mb-8"></div>
          <p className="font-[var(--font-inter)] font-light text-[clamp(1.1rem,2vw,1.5rem)] text-purple-300 mb-4 tracking-wider">
            Lightweight / Edge Devices
          </p>
          <p className="font-[var(--font-inter)] font-extralight text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Perfect for phones, tablets, Raspberry Pi, and low-power devices. These models run efficiently on CPU-only systems with minimal RAM requirements.
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-gradient-to-br from-slate-950/50 via-black to-slate-950/50 rounded-2xl p-2 border border-purple-500/20 flex gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-6 py-3 rounded-xl font-[var(--font-inter)] font-medium text-sm tracking-wider transition-all duration-300 flex items-center gap-2 ${
                viewMode === 'grid'
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                  : 'text-slate-400 hover:text-purple-300'
              }`}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z"/>
              </svg>
              GRID VIEW
            </button>
            <button
              onClick={() => setViewMode('individual')}
              className={`px-6 py-3 rounded-xl font-[var(--font-inter)] font-medium text-sm tracking-wider transition-all duration-300 flex items-center gap-2 ${
                viewMode === 'individual'
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                  : 'text-slate-400 hover:text-purple-300'
              }`}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 3h18v4H3V3zm0 7h18v4H3v-4zm0 7h18v4H3v-4z"/>
              </svg>
              INDIVIDUAL VIEW
            </button>
          </div>
        </div>

        {/* Grid View - Comparison Chart */}
        {viewMode === 'grid' && (
          <div className="overflow-x-auto mb-16 scroll-animate">
            <div className="bg-gradient-to-br from-slate-950/50 via-black to-slate-950/50 rounded-2xl border border-purple-500/20 shadow-xl shadow-purple-500/5">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-purple-500/20">
                    <th className="text-left p-6 font-[var(--font-raleway)] font-light text-xl text-purple-300 tracking-wide">Feature</th>
                    {models.map((model, i) => (
                      <th key={i} className="text-center p-6 font-[var(--font-raleway)] font-light text-xl text-white tracking-wide">
                        {model.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-purple-500/10 hover:bg-purple-500/5 transition-colors">
                    <td className="p-6 font-[var(--font-inter)] font-medium text-slate-300">Parameters</td>
                    {models.map((model, i) => (
                      <td key={i} className="text-center p-6 font-[var(--font-inter)] font-light text-purple-200">
                        {model.params}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-purple-500/10 hover:bg-purple-500/5 transition-colors">
                    <td className="p-6 font-[var(--font-inter)] font-medium text-slate-300">RAM Required</td>
                    {models.map((model, i) => (
                      <td key={i} className="text-center p-6 font-[var(--font-inter)] font-light text-slate-300">
                        {model.ram}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-purple-500/10 hover:bg-purple-500/5 transition-colors">
                    <td className="p-6 font-[var(--font-inter)] font-medium text-slate-300">GPU Requirement</td>
                    {models.map((model, i) => (
                      <td key={i} className="text-center p-6 font-[var(--font-inter)] font-light text-slate-300">
                        {model.gpu}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-purple-500/10 hover:bg-purple-500/5 transition-colors">
                    <td className="p-6 font-[var(--font-inter)] font-medium text-slate-300">Inference Speed</td>
                    {models.map((model, i) => (
                      <td key={i} className="text-center p-6 font-[var(--font-inter)] font-light text-slate-300">
                        {model.speed}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-purple-500/10 hover:bg-purple-500/5 transition-colors">
                    <td className="p-6 font-[var(--font-inter)] font-medium text-slate-300">Primary Use Case</td>
                    {models.map((model, i) => (
                      <td key={i} className="text-center p-6 font-[var(--font-inter)] font-light text-slate-300">
                        {model.primaryUse}
                      </td>
                    ))}
                  </tr>
                  <tr className="hover:bg-purple-500/5 transition-colors">
                    <td className="p-6 font-[var(--font-inter)] font-medium text-slate-300">License</td>
                    {models.map((model, i) => (
                      <td key={i} className="text-center p-6 font-[var(--font-inter)] font-light text-slate-300">
                        {model.license}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Individual View */}
        {viewMode === 'individual' && (
          <div className="space-y-16">
          {models.map((model, index) => (
            <div key={index} className="scroll-animate">
              <div className="bg-gradient-to-br from-slate-950/50 via-black to-slate-950/50 rounded-3xl p-10 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-700 shadow-xl shadow-purple-500/5">
                <div className="mb-8">
                  <h2 className="font-[var(--font-raleway)] font-light text-[clamp(2rem,5vw,3.5rem)] text-white mb-3 tracking-wide">
                    {model.name}
                  </h2>
                  <p className="font-[var(--font-inter)] font-extralight text-xl text-purple-300">
                    {model.params} parameters
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-10">
                  {/* Best For */}
                  <div>
                    <h3 className="font-[var(--font-raleway)] font-light text-2xl text-white mb-6 tracking-wide">
                      Best For
                    </h3>
                    <ul className="space-y-3 font-[var(--font-inter)] font-light text-lg text-slate-300">
                      {model.bestFor.map((use, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="text-purple-400 mt-1">•</span>
                          <span>{use}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Strengths */}
                  <div>
                    <h3 className="font-[var(--font-raleway)] font-light text-2xl text-white mb-6 tracking-wide">
                      Key Strengths
                    </h3>
                    <ul className="space-y-3 font-[var(--font-inter)] font-light text-lg text-slate-300">
                      {model.strengths.map((strength, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="text-purple-400 mt-1">✓</span>
                          <span>{strength}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
          </div>
        )}

        {/* Bottom Info */}
        <div className="mt-24 text-center">
          <div className="h-px w-64 bg-gradient-to-r from-transparent via-purple-500 to-transparent mx-auto mb-12"></div>
          <p className="font-[var(--font-raleway)] font-light text-[clamp(1.5rem,3vw,2rem)] text-slate-400 mb-8 tracking-wide">
            All models optimized for edge devices with 4-bit quantization
          </p>
        </div>
      </div>
    </div>
  );
}
