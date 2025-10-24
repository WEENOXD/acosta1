'use client';

import { useEffect } from 'react';

export default function BuildPage() {
  useEffect(() => {
    // Scroll animation observer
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

    const animatedElements = document.querySelectorAll('.scroll-animate, .stage-title');
    animatedElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
  return (
    <div className="relative bg-black min-h-screen">
      {/* Fixed Navigation - Same as home */}
      <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50">
        <a href="/" className="block">
          <div className="bg-gradient-to-br from-black via-slate-950 to-black backdrop-blur-3xl rounded-[2.5rem] px-8 py-4 shadow-2xl border border-white/5 hover:border-white/10 transition-all duration-700">
            <span className="font-[var(--font-inter)] font-medium text-lg tracking-wider text-white">
              ← Back to Home
            </span>
          </div>
        </a>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-8 py-32 pb-40">
        {/* Header */}
        <div className="text-center mb-32 mt-16">
          <h1 className="font-[var(--font-raleway)] font-extralight text-[clamp(4rem,12vw,8rem)] tracking-[0.1em] text-white mb-8 leading-[0.9]">
            BUILD YOUR AI
          </h1>
          <div className="h-px w-48 bg-gradient-to-r from-transparent via-purple-500 to-transparent mx-auto mb-8"></div>
          <p className="font-[var(--font-inter)] font-extralight text-[clamp(1.1rem,2.5vw,1.75rem)] text-slate-400 max-w-3xl mx-auto leading-relaxed tracking-wide">
            Choose the right model for your device. No cloud required.
          </p>
        </div>

        {/* Stage 1 - Lumanara */}
        <section className="mb-32 scroll-animate">
          <div className="mb-10 text-center">
            <h2 className="stage-title font-[var(--font-raleway)] font-extralight text-[clamp(3.5rem,8vw,5.5rem)] text-transparent bg-gradient-to-r from-purple-400 via-purple-300 to-purple-500 bg-clip-text mb-8 tracking-wide leading-none">
              LUMANARA
            </h2>
            <p className="font-[var(--font-inter)] font-light text-[clamp(1.1rem,2vw,1.5rem)] text-purple-300 mb-3 tracking-wider">
              Lightweight / Edge Devices
            </p>
            <p className="font-[var(--font-inter)] font-extralight text-lg text-slate-500 tracking-wide">
              Phones, tablets, Raspberry Pi, mini PCs, low-RAM laptops
            </p>
          </div>

          <div className="bg-gradient-to-br from-slate-950/50 via-black to-slate-950/50 rounded-3xl p-10 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-700 shadow-xl shadow-purple-500/5">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Specs */}
              <div>
                <h3 className="font-[var(--font-raleway)] font-light text-2xl text-white mb-6 tracking-wide">
                  Hardware Requirements
                </h3>
                <ul className="space-y-3 font-[var(--font-inter)] font-light text-lg text-slate-400">
                  <li>≤ 8 GB RAM</li>
                  <li>CPU-only or weak GPU</li>
                  <li>0.5B – 3B parameters</li>
                  <li>4-bit quantization</li>
                </ul>

                <h3 className="font-[var(--font-raleway)] font-light text-2xl text-white mb-6 mt-10 tracking-wide">
                  Recommended Models
                </h3>
                <ul className="space-y-3 font-[var(--font-inter)] font-normal text-lg text-purple-200">
                  <li>• TinyLlama 1.1B</li>
                  <li>• Phi-3 Mini</li>
                  <li>• Orca 2 (3B)</li>
                  <li>• StableLM 2 1.6B</li>
                </ul>
              </div>

              {/* Use Cases */}
              <div>
                <h3 className="font-[var(--font-raleway)] font-light text-2xl text-white mb-6 tracking-wide">
                  Best For
                </h3>
                <ul className="space-y-4 font-[var(--font-inter)] font-light text-lg text-slate-400">
                  <li>Basic chat</li>
                  <li>Summarization</li>
                  <li>Grammar correction</li>
                  <li>Lightweight assistants</li>
                  <li>IoT applications</li>
                </ul>
              </div>
            </div>

            {/* Choose Button */}
            <div className="flex justify-center mt-8">
              <a href="/build/lumanara">
                <button className="group relative px-12 py-4 bg-gradient-to-r from-purple-600 via-purple-500 to-purple-600 rounded-full font-[var(--font-inter)] font-semibold text-lg tracking-[0.15em] text-white shadow-xl shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105 transition-all duration-500 ease-out overflow-hidden">
                  <span className="relative z-10">CHOOSE LUMANARA</span>
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer"></span>
                </button>
              </a>
            </div>
          </div>
        </section>

        {/* Stage 2 - Nivara */}
        <section className="mb-32 scroll-animate">
          <div className="mb-10 text-center">
            <h2 className="stage-title font-[var(--font-raleway)] font-extralight text-[clamp(3.5rem,8vw,5.5rem)] text-transparent bg-gradient-to-r from-pink-400 via-pink-300 to-pink-500 bg-clip-text mb-8 tracking-wide leading-none">
              NIVARA
            </h2>
            <p className="font-[var(--font-inter)] font-light text-[clamp(1.1rem,2vw,1.5rem)] text-pink-300 mb-3 tracking-wider">
              Mid-Range / Consumer Devices
            </p>
            <p className="font-[var(--font-inter)] font-extralight text-lg text-slate-500 tracking-wide">
              Mid laptops, desktops, single-GPU PCs
            </p>
          </div>

          <div className="bg-gradient-to-br from-slate-950/50 via-black to-slate-950/50 rounded-3xl p-10 border border-pink-500/20 hover:border-pink-500/40 transition-all duration-700 shadow-xl shadow-pink-500/5">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Specs */}
              <div>
                <h3 className="font-[var(--font-raleway)] font-light text-2xl text-white mb-6 tracking-wide">
                  Hardware Requirements
                </h3>
                <ul className="space-y-3 font-[var(--font-inter)] font-light text-lg text-slate-400">
                  <li>8–16 GB RAM</li>
                  <li>GPU: 6–12 GB VRAM</li>
                  <li>7B – 14B parameters</li>
                  <li>4-bit or 6-bit quantization</li>
                </ul>

                <h3 className="font-[var(--font-raleway)] font-light text-2xl text-white mb-6 mt-10 tracking-wide">
                  Recommended Models
                </h3>
                <ul className="space-y-3 font-[var(--font-inter)] font-normal text-lg text-pink-200">
                  <li>• Mistral 7B</li>
                  <li>• Llama 3.1 8B</li>
                  <li>• Gemma 2 9B</li>
                  <li>• Qwen 2.5 7B</li>
                </ul>
              </div>

              {/* Use Cases */}
              <div>
                <h3 className="font-[var(--font-raleway)] font-light text-2xl text-white mb-6 tracking-wide">
                  Best For
                </h3>
                <ul className="space-y-4 font-[var(--font-inter)] font-light text-lg text-slate-400">
                  <li>Coding assistance</li>
                  <li>Complex reasoning</li>
                  <li>Advanced chatbots</li>
                  <li>Document summarization</li>
                  <li>Offline research</li>
                </ul>
              </div>
            </div>

            {/* Choose Button */}
            <div className="flex justify-center mt-8">
              <a href="/build/nivara">
                <button className="group relative px-12 py-4 bg-gradient-to-r from-pink-600 via-pink-500 to-pink-600 rounded-full font-[var(--font-inter)] font-semibold text-lg tracking-[0.15em] text-white shadow-xl shadow-pink-500/30 hover:shadow-pink-500/50 hover:scale-105 transition-all duration-500 ease-out overflow-hidden">
                  <span className="relative z-10">CHOOSE NIVARA</span>
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer"></span>
                </button>
              </a>
            </div>
          </div>
        </section>

        {/* Stage 3 - Abyra */}
        <section className="mb-32 scroll-animate">
          <div className="mb-10 text-center">
            <h2 className="stage-title font-[var(--font-raleway)] font-extralight text-[clamp(3.5rem,8vw,5.5rem)] text-transparent bg-gradient-to-r from-green-400 via-emerald-300 to-green-500 bg-clip-text mb-8 tracking-wide leading-none">
              ABYRA
            </h2>
            <p className="font-[var(--font-inter)] font-light text-[clamp(1.1rem,2vw,1.5rem)] text-green-300 mb-3 tracking-wider">
              High-End / Workstation Devices
            </p>
            <p className="font-[var(--font-inter)] font-extralight text-lg text-slate-500 tracking-wide">
              Desktops, servers, multi-GPU rigs
            </p>
          </div>

          <div className="bg-gradient-to-br from-slate-950/50 via-black to-slate-950/50 rounded-3xl p-10 border border-green-500/20 hover:border-green-500/40 transition-all duration-700 shadow-xl shadow-green-500/5">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Specs */}
              <div>
                <h3 className="font-[var(--font-raleway)] font-light text-2xl text-white mb-6 tracking-wide">
                  Hardware Requirements
                </h3>
                <ul className="space-y-3 font-[var(--font-inter)] font-light text-lg text-slate-400">
                  <li>≥ 32 GB RAM</li>
                  <li>GPU: 24–48 GB VRAM</li>
                  <li>30B – 70B+ parameters</li>
                  <li>4-bit or 8-bit quantization</li>
                </ul>

                <h3 className="font-[var(--font-raleway)] font-light text-2xl text-white mb-6 mt-10 tracking-wide">
                  Recommended Models
                </h3>
                <ul className="space-y-3 font-[var(--font-inter)] font-normal text-lg text-green-200">
                  <li>• Llama 3.1 70B</li>
                  <li>• Qwen 2.5 32B</li>
                  <li>• DeepSeek R1 32B</li>
                  <li>• Yi Large 34B</li>
                </ul>
              </div>

              {/* Use Cases */}
              <div>
                <h3 className="font-[var(--font-raleway)] font-light text-2xl text-white mb-6 tracking-wide">
                  Best For
                </h3>
                <ul className="space-y-4 font-[var(--font-inter)] font-light text-lg text-slate-400">
                  <li>Complex reasoning</li>
                  <li>Large-context tasks</li>
                  <li>Model fine-tuning</li>
                  <li>Research & development</li>
                  <li>Production deployments</li>
                </ul>
              </div>
            </div>

            {/* Choose Button */}
            <div className="flex justify-center mt-8">
              <a href="/build/abyra">
                <button className="group relative px-12 py-4 bg-gradient-to-r from-green-600 via-emerald-500 to-green-600 rounded-full font-[var(--font-inter)] font-semibold text-lg tracking-[0.15em] text-white shadow-xl shadow-green-500/30 hover:shadow-green-500/50 hover:scale-105 transition-all duration-500 ease-out overflow-hidden">
                  <span className="relative z-10">CHOOSE ABYRA</span>
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer"></span>
                </button>
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
