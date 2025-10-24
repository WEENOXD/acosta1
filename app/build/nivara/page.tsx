'use client';

import { useEffect, useState } from 'react';

export default function NivaraPage() {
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
      name: 'Mistral 7B',
      params: '7B',
      ram: '8-12 GB',
      gpu: '6-8 GB VRAM',
      speed: 'Fast',
      primaryUse: 'Full-stack coding',
      license: 'Apache 2.0',
      bestFor: [
        'Full-stack code generation',
        'Technical documentation writing',
        'Complex reasoning and analysis',
        'Multi-turn conversations',
        'Data science workflows'
      ],
      strengths: [
        'Exceptional code quality',
        'Strong instruction following',
        'Fast inference with sliding window',
        'Apache 2.0 open source'
      ]
    },
    {
      name: 'Llama 3.1 8B',
      params: '8B',
      ram: '8-12 GB',
      gpu: '6-8 GB VRAM',
      speed: 'Fast',
      primaryUse: 'Professional content',
      license: 'Llama 3.1',
      bestFor: [
        'Professional content creation',
        'Advanced chatbot systems',
        'Code review and refactoring',
        'Research paper summarization',
        'Multi-language translation'
      ],
      strengths: [
        'Meta-backed reliability',
        'Excellent multilingual support',
        'Strong context understanding',
        'Great general-purpose performance'
      ]
    },
    {
      name: 'Gemma 2 9B',
      params: '9B',
      ram: '12-16 GB',
      gpu: '8-12 GB VRAM',
      speed: 'Moderate',
      primaryUse: 'Safe AI applications',
      license: 'Gemma',
      bestFor: [
        'Safe, responsible AI applications',
        'Educational content generation',
        'Customer service automation',
        'Creative writing assistance',
        'Enterprise chatbots'
      ],
      strengths: [
        'Google DeepMind quality',
        'Safety-focused training',
        'Excellent factual accuracy',
        'Commercial-friendly license'
      ]
    },
    {
      name: 'Qwen 2.5 7B',
      params: '7B',
      ram: '8-12 GB',
      gpu: '6-8 GB VRAM',
      speed: 'Fast',
      primaryUse: 'Math & STEM tasks',
      license: 'Apache 2.0',
      bestFor: [
        'Mathematical problem solving',
        'Scientific computing tasks',
        'Multilingual code generation',
        'Complex data analysis',
        'Academic research assistance'
      ],
      strengths: [
        'Strong STEM capabilities',
        'Excellent math reasoning',
        'Multilingual expertise',
        'Advanced coding abilities'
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
          <h1 className="font-[var(--font-raleway)] font-extralight text-[clamp(4rem,12vw,8rem)] text-transparent bg-gradient-to-r from-pink-400 via-pink-300 to-pink-500 bg-clip-text mb-8 tracking-[0.1em] leading-[0.9]">
            NIVARA
          </h1>
          <div className="h-px w-48 bg-gradient-to-r from-transparent via-pink-500 to-transparent mx-auto mb-8"></div>
          <p className="font-[var(--font-inter)] font-light text-[clamp(1.1rem,2vw,1.5rem)] text-pink-300 mb-4 tracking-wider">
            Mid-Range / Consumer Devices
          </p>
          <p className="font-[var(--font-inter)] font-extralight text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Ideal for mid-range laptops, desktops, and single-GPU PCs. These models offer professional-grade performance for serious work.
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-gradient-to-br from-slate-950/50 via-black to-slate-950/50 rounded-2xl p-2 border border-pink-500/20 flex gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-6 py-3 rounded-xl font-[var(--font-inter)] font-medium text-sm tracking-wider transition-all duration-300 flex items-center gap-2 ${
                viewMode === 'grid'
                  ? 'bg-pink-500/20 text-pink-300 border border-pink-500/40'
                  : 'text-slate-400 hover:text-pink-300'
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
                  ? 'bg-pink-500/20 text-pink-300 border border-pink-500/40'
                  : 'text-slate-400 hover:text-pink-300'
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
            <div className="bg-gradient-to-br from-slate-950/50 via-black to-slate-950/50 rounded-2xl border border-pink-500/20 shadow-xl shadow-pink-500/5">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-pink-500/20">
                    <th className="text-left p-6 font-[var(--font-raleway)] font-light text-xl text-pink-300 tracking-wide">Feature</th>
                    {models.map((model, i) => (
                      <th key={i} className="text-center p-6 font-[var(--font-raleway)] font-light text-xl text-white tracking-wide">
                        {model.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-pink-500/10 hover:bg-pink-500/5 transition-colors">
                    <td className="p-6 font-[var(--font-inter)] font-medium text-slate-300">Parameters</td>
                    {models.map((model, i) => (
                      <td key={i} className="text-center p-6 font-[var(--font-inter)] font-light text-pink-200">
                        {model.params}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-pink-500/10 hover:bg-pink-500/5 transition-colors">
                    <td className="p-6 font-[var(--font-inter)] font-medium text-slate-300">RAM Required</td>
                    {models.map((model, i) => (
                      <td key={i} className="text-center p-6 font-[var(--font-inter)] font-light text-slate-300">
                        {model.ram}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-pink-500/10 hover:bg-pink-500/5 transition-colors">
                    <td className="p-6 font-[var(--font-inter)] font-medium text-slate-300">GPU Requirement</td>
                    {models.map((model, i) => (
                      <td key={i} className="text-center p-6 font-[var(--font-inter)] font-light text-slate-300">
                        {model.gpu}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-pink-500/10 hover:bg-pink-500/5 transition-colors">
                    <td className="p-6 font-[var(--font-inter)] font-medium text-slate-300">Inference Speed</td>
                    {models.map((model, i) => (
                      <td key={i} className="text-center p-6 font-[var(--font-inter)] font-light text-slate-300">
                        {model.speed}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-pink-500/10 hover:bg-pink-500/5 transition-colors">
                    <td className="p-6 font-[var(--font-inter)] font-medium text-slate-300">Primary Use Case</td>
                    {models.map((model, i) => (
                      <td key={i} className="text-center p-6 font-[var(--font-inter)] font-light text-slate-300">
                        {model.primaryUse}
                      </td>
                    ))}
                  </tr>
                  <tr className="hover:bg-pink-500/5 transition-colors">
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
              <div className="bg-gradient-to-br from-slate-950/50 via-black to-slate-950/50 rounded-3xl p-10 border border-pink-500/20 hover:border-pink-500/40 transition-all duration-700 shadow-xl shadow-pink-500/5">
                <div className="mb-8">
                  <h2 className="font-[var(--font-raleway)] font-light text-[clamp(2rem,5vw,3.5rem)] text-white mb-3 tracking-wide">
                    {model.name}
                  </h2>
                  <p className="font-[var(--font-inter)] font-extralight text-xl text-pink-300">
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
                          <span className="text-pink-400 mt-1">•</span>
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
                          <span className="text-pink-400 mt-1">✓</span>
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
          <div className="h-px w-64 bg-gradient-to-r from-transparent via-pink-500 to-transparent mx-auto mb-12"></div>
          <p className="font-[var(--font-raleway)] font-light text-[clamp(1.5rem,3vw,2rem)] text-slate-400 mb-8 tracking-wide">
            All models optimized with 4-6 bit quantization for GPUs with 6-12GB VRAM
          </p>
        </div>
      </div>
    </div>
  );
}
