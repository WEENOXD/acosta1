'use client';

import { useEffect, useState } from 'react';

export default function AbyraPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'individual'>('grid');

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
      name: 'Llama 3.1 70B',
      params: '70B',
      ram: '≥ 32 GB',
      gpu: '24-40 GB VRAM',
      speed: 'Moderate',
      primaryUse: 'Enterprise production',
      license: 'Llama 3.1',
      bestFor: [
        'Enterprise-grade production systems',
        'Complex multi-step reasoning tasks',
        'Advanced code generation and debugging',
        'Long-context document analysis',
        'Research and development workflows'
      ],
      strengths: [
        'Meta-backed stability',
        'Exceptional instruction following',
        'Strong mathematical reasoning',
        'Excellent long-context handling'
      ]
    },
    {
      name: 'Qwen 2.5 32B',
      params: '32B',
      ram: '≥ 24 GB',
      gpu: '16-24 GB VRAM',
      speed: 'Fast',
      primaryUse: 'Multilingual & STEM',
      license: 'Apache 2.0',
      bestFor: [
        'Multilingual enterprise applications',
        'Scientific research and analysis',
        'Complex coding projects',
        'Technical documentation generation',
        'Data science and analytics'
      ],
      strengths: [
        'Superior multilingual capabilities',
        'Advanced STEM knowledge',
        'Excellent code understanding',
        'Strong reasoning performance'
      ]
    },
    {
      name: 'DeepSeek R1 32B',
      params: '32B',
      ram: '≥ 24 GB',
      gpu: '16-24 GB VRAM',
      speed: 'Fast',
      primaryUse: 'Complex reasoning',
      license: 'MIT',
      bestFor: [
        'Complex problem-solving workflows',
        'Research-intensive applications',
        'Multi-step reasoning tasks',
        'Scientific computation',
        'Advanced chatbot systems'
      ],
      strengths: [
        'Specialized reasoning architecture',
        'Strong analytical capabilities',
        'Efficient inference speed',
        'Excellent problem decomposition'
      ]
    },
    {
      name: 'Yi Large 34B',
      params: '34B',
      ram: '≥ 24 GB',
      gpu: '16-24 GB VRAM',
      speed: 'Fast',
      primaryUse: 'General enterprise',
      license: 'Apache 2.0',
      bestFor: [
        'General-purpose enterprise AI',
        'Professional content generation',
        'Complex conversational systems',
        'Large-scale data processing',
        'Production API deployments'
      ],
      strengths: [
        '01.AI quality engineering',
        'Balanced performance profile',
        'Strong general capabilities',
        'Commercial-friendly licensing'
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
          <h1 className="font-[var(--font-raleway)] font-extralight text-[clamp(4rem,12vw,8rem)] text-transparent bg-gradient-to-r from-green-400 via-emerald-300 to-green-500 bg-clip-text mb-8 tracking-[0.1em] leading-[0.9]">
            ABYRA
          </h1>
          <div className="h-px w-48 bg-gradient-to-r from-transparent via-green-500 to-transparent mx-auto mb-8"></div>
          <p className="font-[var(--font-inter)] font-light text-[clamp(1.1rem,2vw,1.5rem)] text-green-300 mb-4 tracking-wider">
            High-End / Workstation Devices
          </p>
          <p className="font-[var(--font-inter)] font-extralight text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Built for desktops, servers, and multi-GPU rigs. These models deliver state-of-the-art performance for the most demanding tasks.
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-gradient-to-br from-slate-950/50 via-black to-slate-950/50 rounded-2xl p-2 border border-green-500/20 flex gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-6 py-3 rounded-xl font-[var(--font-inter)] font-medium text-sm tracking-wider transition-all duration-300 flex items-center gap-2 ${
                viewMode === 'grid'
                  ? 'bg-green-500/20 text-green-300 border border-green-500/40'
                  : 'text-slate-400 hover:text-green-300'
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
                  ? 'bg-green-500/20 text-green-300 border border-green-500/40'
                  : 'text-slate-400 hover:text-green-300'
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
            <div className="bg-gradient-to-br from-slate-950/50 via-black to-slate-950/50 rounded-2xl border border-green-500/20 shadow-xl shadow-green-500/5">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-green-500/20">
                    <th className="text-left p-6 font-[var(--font-raleway)] font-light text-xl text-green-300 tracking-wide">Feature</th>
                    {models.map((model, i) => (
                      <th key={i} className="text-center p-6 font-[var(--font-raleway)] font-light text-xl text-white tracking-wide">
                        {model.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-green-500/10 hover:bg-green-500/5 transition-colors">
                    <td className="p-6 font-[var(--font-inter)] font-medium text-slate-300">Parameters</td>
                    {models.map((model, i) => (
                      <td key={i} className="text-center p-6 font-[var(--font-inter)] font-light text-green-200">
                        {model.params}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-green-500/10 hover:bg-green-500/5 transition-colors">
                    <td className="p-6 font-[var(--font-inter)] font-medium text-slate-300">RAM Required</td>
                    {models.map((model, i) => (
                      <td key={i} className="text-center p-6 font-[var(--font-inter)] font-light text-slate-300">
                        {model.ram}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-green-500/10 hover:bg-green-500/5 transition-colors">
                    <td className="p-6 font-[var(--font-inter)] font-medium text-slate-300">GPU Requirement</td>
                    {models.map((model, i) => (
                      <td key={i} className="text-center p-6 font-[var(--font-inter)] font-light text-slate-300">
                        {model.gpu}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-green-500/10 hover:bg-green-500/5 transition-colors">
                    <td className="p-6 font-[var(--font-inter)] font-medium text-slate-300">Inference Speed</td>
                    {models.map((model, i) => (
                      <td key={i} className="text-center p-6 font-[var(--font-inter)] font-light text-slate-300">
                        {model.speed}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-green-500/10 hover:bg-green-500/5 transition-colors">
                    <td className="p-6 font-[var(--font-inter)] font-medium text-slate-300">Primary Use Case</td>
                    {models.map((model, i) => (
                      <td key={i} className="text-center p-6 font-[var(--font-inter)] font-light text-slate-300">
                        {model.primaryUse}
                      </td>
                    ))}
                  </tr>
                  <tr className="hover:bg-green-500/5 transition-colors">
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
              <div className="bg-gradient-to-br from-slate-950/50 via-black to-slate-950/50 rounded-3xl p-10 border border-green-500/20 hover:border-green-500/40 transition-all duration-700 shadow-xl shadow-green-500/5">
                <div className="mb-8">
                  <h2 className="font-[var(--font-raleway)] font-light text-[clamp(2rem,5vw,3.5rem)] text-white mb-3 tracking-wide">
                    {model.name}
                  </h2>
                  <p className="font-[var(--font-inter)] font-extralight text-xl text-green-300">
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
                          <span className="text-green-400 mt-1">•</span>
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
                          <span className="text-green-400 mt-1">✓</span>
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
          <div className="h-px w-64 bg-gradient-to-r from-transparent via-green-500 to-transparent mx-auto mb-12"></div>
          <p className="font-[var(--font-raleway)] font-light text-[clamp(1.5rem,3vw,2rem)] text-slate-400 mb-8 tracking-wide">
            All models optimized with 4-8 bit quantization for GPUs with 24-48GB VRAM
          </p>
        </div>
      </div>
    </div>
  );
}
