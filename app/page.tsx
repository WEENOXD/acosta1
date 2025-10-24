'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [activeRoute, setActiveRoute] = useState('home');
  const [hoveredRoute, setHoveredRoute] = useState<string | null>(null);
  const [sliderStyle, setSliderStyle] = useState({ left: 0, width: 0 });

  useEffect(() => {
    // Initialize slider position on mount
    const activeButton = document.querySelector(`[data-route="${activeRoute}"]`) as HTMLElement;
    if (activeButton) {
      setSliderStyle({
        left: activeButton.offsetLeft,
        width: activeButton.offsetWidth,
      });
    }
  }, [activeRoute]);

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

    const animatedElements = document.querySelectorAll('.scroll-animate, .scroll-animate-left, .scroll-animate-right');
    animatedElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const routes = [
    { id: 'home', label: 'Home', icon: '◆' },
    { id: 'about', label: 'About', icon: '◇' },
    { id: 'build', label: 'Build', icon: '◈' },
    { id: 'contact', label: 'Contact', icon: '◉' },
  ];

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>, routeId: string) => {
    setHoveredRoute(routeId);
    const button = e.currentTarget;
    setSliderStyle({
      left: button.offsetLeft,
      width: button.offsetWidth,
    });
  };

  const handleMouseLeave = () => {
    setHoveredRoute(null);
    // Reset to active route position
    const activeButton = document.querySelector(`[data-route="${activeRoute}"]`) as HTMLElement;
    if (activeButton) {
      setSliderStyle({
        left: activeButton.offsetLeft,
        width: activeButton.offsetWidth,
      });
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>, routeId: string) => {
    setActiveRoute(routeId);
    const button = e.currentTarget;
    setSliderStyle({
      left: button.offsetLeft,
      width: button.offsetWidth,
    });

    // Handle scrolling for specific routes
    if (routeId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (routeId === 'about') {
      const aboutSection = document.getElementById('about-section');
      if (aboutSection) {
        aboutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else if (routeId === 'build') {
      window.location.href = '/build';
    }
  };

  return (
    <div className="relative bg-black">
      {/* Hero Section */}
      <div className="relative min-h-screen flex flex-col items-center justify-center bg-black">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(139,92,246,0.08),rgba(0,0,0,0))]"></div>

        {/* Dynamic Island Navigation - Enhanced */}
        <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50">
          <div className="bg-gradient-to-br from-black via-slate-950 to-black backdrop-blur-3xl rounded-[2.5rem] px-8 py-4 shadow-2xl border border-white/5 hover:border-white/10 transition-all duration-700">
            <ul className="flex items-center gap-3 relative">
              {/* Sliding background */}
              <div
                className="absolute top-0 bottom-0 bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 rounded-full shadow-2xl shadow-pink-500/40 transition-all duration-500 ease-out"
                style={{
                  left: `${sliderStyle.left}px`,
                  width: `${sliderStyle.width}px`,
                }}
              >
                <span className="absolute inset-0 animate-pulse bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 opacity-30 rounded-full"></span>
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer rounded-full"></span>
              </div>

              {routes.map((route) => (
                <li key={route.id}>
                  <button
                    data-route={route.id}
                    onClick={(e) => handleClick(e, route.id)}
                    onMouseEnter={(e) => handleMouseEnter(e, route.id)}
                    onMouseLeave={handleMouseLeave}
                    className={`font-[var(--font-inter)] font-medium px-8 py-4 rounded-full transition-all duration-500 ease-out relative ${
                      activeRoute === route.id || hoveredRoute === route.id
                        ? 'text-white'
                        : 'text-white/50 hover:text-white/70'
                    }`}
                  >
                    <span className="relative z-10 flex items-center gap-3 text-lg tracking-wider">
                      <span className={`transition-all duration-700 ${activeRoute === route.id ? 'rotate-180 scale-125' : 'rotate-0'}`}>
                        {route.icon}
                      </span>
                      {route.label}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Main content */}
        <main className="relative z-10 text-center px-6 sm:px-8 mb-20">
          {/* Main headline - sleeker and taller */}
          <h1 className="font-[var(--font-raleway)] font-extralight text-[clamp(5rem,18vw,16rem)] leading-[0.85] tracking-[0.05em] text-white mb-4 transition-all duration-700 hover:tracking-[0.15em] hover:scale-105" style={{ letterSpacing: '0.15em' }}>
            ACOSTA
          </h1>

          {/* Subtitle */}
          <p className="font-[var(--font-inter)] font-extralight text-[clamp(1.5rem,3.5vw,2.5rem)] tracking-[0.3em] text-slate-300 uppercase">
            AI, ON YOUR SHORE.
          </p>

          {/* Decorative line */}
          <div className="mt-12 flex justify-center">
            <div className="h-[1px] w-32 bg-gradient-to-r from-transparent via-pink-400/50 to-transparent"></div>
          </div>
        </main>

        {/* Shore Element - Positioned closer to the text */}
        <div className="absolute top-[55%] left-0 right-0 h-[45%] z-20 pointer-events-none">
          {/* Wave layers */}
          <div className="absolute bottom-0 left-0 right-0 h-full">
            {/* First wave - purple */}
            <svg
              className="absolute bottom-0 w-full h-full opacity-70 animate-wave"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 1440 320"
              preserveAspectRatio="none"
            >
              <path
                fill="url(#gradient1)"
                fillOpacity="1"
                d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
              ></path>
              <defs>
                <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" style={{ stopColor: '#a855f7', stopOpacity: 1 }} />
                  <stop offset="50%" style={{ stopColor: '#ec4899', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: '#6366f1', stopOpacity: 1 }} />
                </linearGradient>
              </defs>
            </svg>

            {/* Second wave - pink */}
            <svg
              className="absolute bottom-0 w-full h-5/6 opacity-80 animate-wave-reverse"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 1440 320"
              preserveAspectRatio="none"
              style={{ animationDelay: '0.5s' }}
            >
              <path
                fill="url(#gradient2)"
                fillOpacity="1"
                d="M0,192L48,176C96,160,192,128,288,133.3C384,139,480,181,576,186.7C672,192,768,160,864,144C960,128,1056,128,1152,144C1248,160,1344,192,1392,208L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
              ></path>
              <defs>
                <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" style={{ stopColor: '#ec4899', stopOpacity: 1 }} />
                  <stop offset="50%" style={{ stopColor: '#f472b6', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: '#a855f7', stopOpacity: 1 }} />
                </linearGradient>
              </defs>
            </svg>

            {/* Third wave - black with purple highlights */}
            <svg
              className="absolute bottom-0 w-full h-3/4 animate-wave"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 1440 320"
              preserveAspectRatio="none"
              style={{ animationDelay: '1s', animationDuration: '9s' }}
            >
              <path
                fill="url(#gradient3)"
                fillOpacity="1"
                d="M0,256L48,240C96,224,192,192,288,181.3C384,171,480,181,576,192C672,203,768,213,864,213.3C960,213,1056,203,1152,181.3C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
              ></path>
              <defs>
                <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" style={{ stopColor: '#1e1b4b', stopOpacity: 1 }} />
                  <stop offset="30%" style={{ stopColor: '#4c1d95', stopOpacity: 1 }} />
                  <stop offset="60%" style={{ stopColor: '#831843', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: '#000000', stopOpacity: 1 }} />
                </linearGradient>
              </defs>
            </svg>

            {/* Bottom wavy edges - inverted waves */}
            {/* Bottom edge for black wave */}
            <svg
              className="absolute bottom-0 w-full h-24 translate-y-full animate-wave-reverse"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 1440 320"
              preserveAspectRatio="none"
              style={{ transform: 'translateY(100%) scaleY(-1)', animationDelay: '1.5s', animationDuration: '10s' }}
            >
              <path
                fill="#000000"
                fillOpacity="1"
                d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
              ></path>
            </svg>
          </div>
        </div>

        {/* Floating elements for visual interest */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-purple-400/30 opacity-60 animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-1.5 h-1.5 rounded-full bg-pink-400/30 opacity-50 animate-pulse delay-300"></div>
        <div className="absolute top-1/2 right-1/3 w-1 h-1 rounded-full bg-purple-300/40 opacity-60 animate-pulse delay-700"></div>
      </div>

      {/* Dramatic AI Quote Section */}
      <section id="about-section" className="relative bg-black py-20 flex items-center z-30">
        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
          <div className="max-w-3xl">
            <blockquote className="space-y-6">
              <p className="font-[var(--font-raleway)] font-extralight text-[clamp(2.5rem,6vw,5rem)] leading-[1.1] tracking-tight text-white">
                AI is inevitably part of our future.
              </p>
              <p className="font-[var(--font-raleway)] font-light text-[clamp(2rem,5vw,4rem)] leading-[1.15] tracking-tight text-slate-400 italic">
                It isn't a matter of <span className="text-pink-400">if</span> anymore,<br />
                it's a matter of <span className="text-purple-400">how</span>.
              </p>
              <div className="h-px w-48 bg-gradient-to-r from-purple-500 via-pink-500 to-transparent mt-8"></div>
            </blockquote>
          </div>
        </div>
      </section>

      {/* AI Statistics Section */}
      <section className="relative bg-black py-32 flex items-center z-30 overflow-hidden">
        <div className="relative z-10 w-full px-8">
          {/* Section header */}
          <div className="text-center mb-24">
            <h2 className="font-[var(--font-raleway)] font-extralight text-[clamp(2.5rem,6vw,5rem)] tracking-tight text-white mb-6">
              The Scale of AI
            </h2>
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-purple-500 to-transparent mx-auto"></div>
          </div>

          {/* Large Visual Display */}
          <div className="max-w-[1400px] mx-auto space-y-20">
            {/* ChatGPT Stat - Full Width */}
            <div className="relative group scroll-animate-left">
              <div className="bg-gradient-to-br from-slate-950/50 via-black to-slate-950/50 rounded-3xl p-12 border border-white/5 hover:border-pink-500/20 transition-all duration-700 backdrop-blur-sm">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  {/* Left side - Stats */}
                  <div className="space-y-8">
                    <div className="flex items-center gap-4">
                      <div className="w-4 h-4 rounded-full bg-gradient-to-r from-pink-500 to-pink-400 shadow-lg shadow-pink-500/50 animate-pulse"></div>
                      <span className="font-[var(--font-inter)] font-light text-2xl tracking-wider text-pink-300">ChatGPT</span>
                    </div>

                    <div className="space-y-4">
                      <div className="font-[var(--font-raleway)] font-extralight text-[clamp(4rem,12vw,9rem)] leading-none bg-gradient-to-br from-pink-400 via-pink-300 to-pink-500 bg-clip-text text-transparent">
                        2.5B
                      </div>
                      <p className="font-[var(--font-inter)] font-light text-[clamp(1.25rem,2vw,1.75rem)] text-slate-300 tracking-wide">
                        messages every single day
                      </p>
                    </div>

                    <div className="pt-6 border-t border-white/5">
                      <div className="font-[var(--font-raleway)] font-light text-[clamp(2.5rem,6vw,5rem)] text-white">
                        29,000
                      </div>
                      <p className="font-[var(--font-inter)] font-light text-[clamp(1rem,1.5vw,1.25rem)] text-slate-400 tracking-wide mt-2">
                        queries per second
                      </p>
                    </div>
                  </div>

                  {/* Right side - Animated visualization */}
                  <div className="relative h-64">
                    {/* Animated bars representing query volume */}
                    <div className="absolute inset-0 flex items-end justify-center gap-2">
                      <div className="w-6 h-[85%] bg-gradient-to-t from-pink-600 via-pink-500 to-pink-400 rounded-t-lg shadow-lg shadow-pink-500/30 animate-pulse" style={{ animationDelay: '0s', animationDuration: '2s' }}></div>
                      <div className="w-6 h-[65%] bg-gradient-to-t from-pink-600 via-pink-500 to-pink-400 rounded-t-lg shadow-lg shadow-pink-500/30 animate-pulse" style={{ animationDelay: '0.15s', animationDuration: '2s' }}></div>
                      <div className="w-6 h-[92%] bg-gradient-to-t from-pink-600 via-pink-500 to-pink-400 rounded-t-lg shadow-lg shadow-pink-500/30 animate-pulse" style={{ animationDelay: '0.3s', animationDuration: '2s' }}></div>
                      <div className="w-6 h-[78%] bg-gradient-to-t from-pink-600 via-pink-500 to-pink-400 rounded-t-lg shadow-lg shadow-pink-500/30 animate-pulse" style={{ animationDelay: '0.45s', animationDuration: '2s' }}></div>
                      <div className="w-6 h-[88%] bg-gradient-to-t from-pink-600 via-pink-500 to-pink-400 rounded-t-lg shadow-lg shadow-pink-500/30 animate-pulse" style={{ animationDelay: '0.6s', animationDuration: '2s' }}></div>
                      <div className="w-6 h-[72%] bg-gradient-to-t from-pink-600 via-pink-500 to-pink-400 rounded-t-lg shadow-lg shadow-pink-500/30 animate-pulse" style={{ animationDelay: '0.75s', animationDuration: '2s' }}></div>
                      <div className="w-6 h-[95%] bg-gradient-to-t from-pink-600 via-pink-500 to-pink-400 rounded-t-lg shadow-lg shadow-pink-500/30 animate-pulse" style={{ animationDelay: '0.9s', animationDuration: '2s' }}></div>
                      <div className="w-6 h-[68%] bg-gradient-to-t from-pink-600 via-pink-500 to-pink-400 rounded-t-lg shadow-lg shadow-pink-500/30 animate-pulse" style={{ animationDelay: '1.05s', animationDuration: '2s' }}></div>
                      <div className="w-6 h-[82%] bg-gradient-to-t from-pink-600 via-pink-500 to-pink-400 rounded-t-lg shadow-lg shadow-pink-500/30 animate-pulse" style={{ animationDelay: '1.2s', animationDuration: '2s' }}></div>
                      <div className="w-6 h-[90%] bg-gradient-to-t from-pink-600 via-pink-500 to-pink-400 rounded-t-lg shadow-lg shadow-pink-500/30 animate-pulse" style={{ animationDelay: '1.35s', animationDuration: '2s' }}></div>
                      <div className="w-6 h-[75%] bg-gradient-to-t from-pink-600 via-pink-500 to-pink-400 rounded-t-lg shadow-lg shadow-pink-500/30 animate-pulse" style={{ animationDelay: '1.5s', animationDuration: '2s' }}></div>
                      <div className="w-6 h-[98%] bg-gradient-to-t from-pink-600 via-pink-500 to-pink-400 rounded-t-lg shadow-lg shadow-pink-500/30 animate-pulse" style={{ animationDelay: '1.65s', animationDuration: '2s' }}></div>
                    </div>
                    <div className="absolute -bottom-6 left-0 right-0 text-center">
                      <p className="font-[var(--font-inter)] font-extralight text-sm text-slate-500 tracking-wide">
                        real-time activity visualization
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Claude Stat - Full Width */}
            <div className="relative group scroll-animate-right">
              <div className="bg-gradient-to-br from-slate-950/50 via-black to-slate-950/50 rounded-3xl p-12 border border-white/5 hover:border-purple-500/20 transition-all duration-700 backdrop-blur-sm">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  {/* Left side - Animated visualization */}
                  <div className="relative h-64 order-2 md:order-1">
                    {/* Growth chart visualization */}
                    <div className="absolute inset-0 flex items-end justify-center gap-3">
                      <div className="w-8 h-[20%] bg-gradient-to-t from-purple-600 via-purple-500 to-purple-400 rounded-t-xl shadow-lg shadow-purple-500/40 animate-pulse" style={{ animationDelay: '0s', animationDuration: '2.5s' }}></div>
                      <div className="w-8 h-[35%] bg-gradient-to-t from-purple-600 via-purple-500 to-purple-400 rounded-t-xl shadow-lg shadow-purple-500/40 animate-pulse" style={{ animationDelay: '0.2s', animationDuration: '2.5s' }}></div>
                      <div className="w-8 h-[45%] bg-gradient-to-t from-purple-600 via-purple-500 to-purple-400 rounded-t-xl shadow-lg shadow-purple-500/40 animate-pulse" style={{ animationDelay: '0.4s', animationDuration: '2.5s' }}></div>
                      <div className="w-8 h-[58%] bg-gradient-to-t from-purple-600 via-purple-500 to-purple-400 rounded-t-xl shadow-lg shadow-purple-500/40 animate-pulse" style={{ animationDelay: '0.6s', animationDuration: '2.5s' }}></div>
                      <div className="w-8 h-[72%] bg-gradient-to-t from-purple-600 via-purple-500 to-purple-400 rounded-t-xl shadow-lg shadow-purple-500/40 animate-pulse" style={{ animationDelay: '0.8s', animationDuration: '2.5s' }}></div>
                      <div className="w-8 h-[85%] bg-gradient-to-t from-purple-600 via-purple-500 to-purple-400 rounded-t-xl shadow-lg shadow-purple-500/40 animate-pulse" style={{ animationDelay: '1s', animationDuration: '2.5s' }}></div>
                      <div className="w-8 h-[92%] bg-gradient-to-t from-purple-600 via-purple-500 to-purple-400 rounded-t-xl shadow-lg shadow-purple-500/40 animate-pulse" style={{ animationDelay: '1.2s', animationDuration: '2.5s' }}></div>
                      <div className="w-8 h-full bg-gradient-to-t from-purple-600 via-purple-500 to-purple-400 rounded-t-xl shadow-lg shadow-purple-500/40 animate-pulse" style={{ animationDelay: '1.4s', animationDuration: '2.5s' }}></div>
                    </div>
                    <div className="absolute -bottom-6 left-0 right-0 text-center">
                      <p className="font-[var(--font-inter)] font-extralight text-sm text-slate-500 tracking-wide">
                        exponential growth trajectory
                      </p>
                    </div>
                  </div>

                  {/* Right side - Stats */}
                  <div className="space-y-8 order-1 md:order-2">
                    <div className="flex items-center gap-4">
                      <div className="w-4 h-4 rounded-full bg-gradient-to-r from-purple-500 to-purple-400 shadow-lg shadow-purple-500/50 animate-pulse"></div>
                      <span className="font-[var(--font-inter)] font-light text-2xl tracking-wider text-purple-300">Claude</span>
                    </div>

                    <div className="space-y-4">
                      <div className="font-[var(--font-raleway)] font-extralight text-[clamp(4rem,12vw,9rem)] leading-none bg-gradient-to-br from-purple-400 via-purple-300 to-purple-500 bg-clip-text text-transparent">
                        25B
                      </div>
                      <p className="font-[var(--font-inter)] font-light text-[clamp(1.25rem,2vw,1.75rem)] text-slate-300 tracking-wide">
                        API calls every month
                      </p>
                    </div>

                    <div className="pt-6 border-t border-white/5">
                      <div className="flex items-baseline gap-3">
                        <span className="font-[var(--font-raleway)] font-extralight text-[clamp(2rem,5vw,4rem)] text-purple-300">↑</span>
                        <span className="font-[var(--font-raleway)] font-light text-[clamp(2rem,4vw,3rem)] text-white">300%</span>
                      </div>
                      <p className="font-[var(--font-inter)] font-light text-[clamp(1rem,1.5vw,1.25rem)] text-slate-400 tracking-wide mt-2">
                        year-over-year growth
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Conclusion text */}
          <div className="max-w-6xl mx-auto text-center mt-24">
            <p className="font-[var(--font-raleway)] font-light text-[clamp(1.75rem,3.5vw,2.75rem)] leading-relaxed tracking-tight text-slate-300">
              Quietly powering a <span className="text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 bg-clip-text font-normal">global surge</span> of AI interaction that's reshaping how humans <span className="italic text-white">think</span>, <span className="italic text-white">work</span>, and <span className="italic text-white">create</span>.
            </p>
            <div className="mt-12 h-px w-64 bg-gradient-to-r from-transparent via-pink-500/30 via-purple-500/30 to-transparent mx-auto"></div>
          </div>

          {/* The Cost Section */}
          <div className="max-w-[1400px] mx-auto mt-32">
            <div className="text-center mb-16">
              <h3 className="font-[var(--font-raleway)] font-extralight text-[clamp(2rem,5vw,3.5rem)] tracking-tight text-white mb-4">
                But at what <span className="text-pink-400 italic">cost</span>?
              </h3>
            </div>

            {/* Data Points Grid */}
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {/* Data Point 1 */}
              <div className="relative group scroll-animate">
                <div className="bg-gradient-to-br from-slate-950/30 via-black to-slate-950/30 rounded-2xl p-8 border border-red-500/10 hover:border-red-500/30 transition-all duration-700">
                  <div className="space-y-6">
                    <div className="font-[var(--font-raleway)] font-extralight text-[clamp(3rem,8vw,5rem)] leading-none text-red-400">
                      $0
                    </div>
                    <p className="font-[var(--font-inter)] font-light text-[clamp(1rem,1.5vw,1.25rem)] text-slate-300 leading-relaxed">
                      You pay nothing.<br />
                      <span className="text-slate-500 text-base">But you're paying with your data, privacy, and intellectual property.</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Data Point 2 */}
              <div className="relative group scroll-animate" style={{ animationDelay: '0.1s' }}>
                <div className="bg-gradient-to-br from-slate-950/30 via-black to-slate-950/30 rounded-2xl p-8 border border-red-500/10 hover:border-red-500/30 transition-all duration-700">
                  <div className="space-y-6">
                    <div className="font-[var(--font-raleway)] font-extralight text-[clamp(3rem,8vw,5rem)] leading-none text-red-400">
                      100%
                    </div>
                    <p className="font-[var(--font-inter)] font-light text-[clamp(1rem,1.5vw,1.25rem)] text-slate-300 leading-relaxed">
                      Of your conversations.<br />
                      <span className="text-slate-500 text-base">Stored, analyzed, and used to train models you don't control.</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Data Point 3 */}
              <div className="relative group scroll-animate" style={{ animationDelay: '0.2s' }}>
                <div className="bg-gradient-to-br from-slate-950/30 via-black to-slate-950/30 rounded-2xl p-8 border border-red-500/10 hover:border-red-500/30 transition-all duration-700">
                  <div className="space-y-6">
                    <div className="font-[var(--font-raleway)] font-extralight text-[clamp(3rem,8vw,5rem)] leading-none text-red-400">
                      0
                    </div>
                    <p className="font-[var(--font-inter)] font-light text-[clamp(1rem,1.5vw,1.25rem)] text-slate-300 leading-relaxed">
                      Ownership rights.<br />
                      <span className="text-slate-500 text-base">Everything you create becomes theirs. Read the terms.</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Specific Examples with Sources */}
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              {/* Claude Data Retention */}
              <div className="relative group scroll-animate-left">
                <div className="bg-gradient-to-br from-slate-950/50 via-black to-slate-950/50 rounded-2xl p-8 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-700">
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-2 h-2 rounded-full bg-purple-400"></div>
                      <span className="font-[var(--font-inter)] font-light text-lg text-purple-300">Claude</span>
                    </div>
                    <div className="font-[var(--font-raleway)] font-extralight text-[clamp(2.5rem,6vw,4rem)] leading-none text-purple-400">
                      5 years
                    </div>
                    <p className="font-[var(--font-inter)] font-light text-[clamp(1rem,1.5vw,1.25rem)] text-slate-300 leading-relaxed">
                      They retain your conversations for up to five years.
                    </p>
                    <div className="pt-4 border-t border-white/5">
                      <p className="font-[var(--font-inter)] font-extralight text-sm text-slate-500 italic">
                        Source: Anthropic Privacy Policy
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* OpenAI Competing Models */}
              <div className="relative group scroll-animate-right">
                <div className="bg-gradient-to-br from-slate-950/50 via-black to-slate-950/50 rounded-2xl p-8 border border-pink-500/20 hover:border-pink-500/40 transition-all duration-700">
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-2 h-2 rounded-full bg-pink-400"></div>
                      <span className="font-[var(--font-inter)] font-light text-lg text-pink-300">OpenAI</span>
                    </div>
                    <p className="font-[var(--font-inter)] font-light text-[clamp(1rem,1.5vw,1.25rem)] text-slate-300 leading-relaxed">
                      <span className="text-pink-300">"You may not...</span> use output from the Services to develop models that compete with OpenAI."
                    </p>
                    <p className="font-[var(--font-inter)] font-extralight text-base text-slate-400 leading-relaxed">
                      Your AI-generated work can't be used to build competing systems.
                    </p>
                    <div className="pt-4 border-t border-white/5">
                      <p className="font-[var(--font-inter)] font-extralight text-sm text-slate-500 italic">
                        Source: OpenAI Terms of Use
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Environmental Impact - Full Width */}
            <div className="relative group mt-8 scroll-animate">
              <div className="bg-gradient-to-br from-slate-950/50 via-black to-slate-950/50 rounded-2xl p-10 border border-green-500/20 hover:border-green-500/40 transition-all duration-700">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  {/* Left side - Stats */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-2 h-2 rounded-full bg-green-400"></div>
                      <span className="font-[var(--font-inter)] font-light text-xl text-green-300">Environmental Cost</span>
                    </div>
                    <div className="space-y-4">
                      <div className="font-[var(--font-raleway)] font-extralight text-[clamp(2.5rem,6vw,4.5rem)] leading-none text-green-400">
                        552 tons
                      </div>
                      <p className="font-[var(--font-inter)] font-light text-[clamp(1rem,1.5vw,1.25rem)] text-slate-300 leading-relaxed">
                        of CO₂ to train GPT-3—equivalent to <span className="text-green-300 font-normal">120 cars</span> driven for a year.
                      </p>
                    </div>
                    <div className="pt-4 border-t border-white/5">
                      <p className="font-[var(--font-inter)] font-extralight text-sm text-slate-500 italic">
                        Source: Stanford University HAI Research
                      </p>
                    </div>
                  </div>

                  {/* Right side - Comparison */}
                  <div className="space-y-6">
                    <div className="bg-black/40 rounded-xl p-6 border border-green-500/10">
                      <p className="font-[var(--font-inter)] font-light text-[clamp(1rem,1.5vw,1.25rem)] text-slate-300 leading-relaxed mb-4">
                        Every query to cloud AI travels through massive data centers consuming enormous energy.
                      </p>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <span className="text-red-400 text-xl">☁</span>
                          <span className="font-[var(--font-inter)] font-extralight text-base text-slate-400">
                            Cloud AI: High latency, constant energy drain
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-green-400 text-xl">💻</span>
                          <span className="font-[var(--font-inter)] font-extralight text-base text-slate-300">
                            Local AI: Run on your device, zero cloud overhead
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="font-[var(--font-inter)] font-extralight text-base text-slate-500 leading-relaxed">
                      Local inference uses a fraction of the energy, with no data transmission costs.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Transition Statement */}
            <div className="my-16 text-center">
              <p className="font-[var(--font-raleway)] font-light text-[clamp(1.75rem,3.5vw,2.5rem)] leading-relaxed tracking-tight text-slate-300">
                Not only that—these AIs are being used to <span className="text-red-400 italic font-normal">kill</span>.
              </p>
            </div>

            {/* Military Use - Full Width */}
            <div className="relative group scroll-animate">
              <div className="bg-gradient-to-br from-slate-950/50 via-black to-slate-950/50 rounded-2xl p-10 border border-red-500/30 hover:border-red-500/50 transition-all duration-700">
                <div className="space-y-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-2 h-2 rounded-full bg-red-400"></div>
                    <span className="font-[var(--font-inter)] font-light text-xl text-red-300">Military Applications</span>
                  </div>
                  <p className="font-[var(--font-inter)] font-light text-[clamp(1.1rem,1.75vw,1.5rem)] text-slate-300 leading-relaxed max-w-4xl">
                    Israeli military operations in Gaza have relied on <span className="text-red-300 font-normal">Microsoft and OpenAI cloud services</span> for AI-assisted targeting, with reports indicating that for a "junior Hamas militant, the collateral damage decided was between <span className="text-red-300 font-normal">15 and 20</span>" civilians.
                  </p>
                  <p className="font-[var(--font-inter)] font-extralight text-base text-slate-400 leading-relaxed max-w-4xl italic">
                    "Gaza has been the ultimate showroom for the most sophisticated forms of Israeli defence, surveillance and killing machines."
                  </p>
                  <div className="pt-4 border-t border-white/5">
                    <p className="font-[var(--font-inter)] font-extralight text-sm text-slate-500 italic">
                      Source: +972 Magazine via antonyloewenstein.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom statement */}
            <div className="mt-16 text-center max-w-4xl mx-auto">
              <p className="font-[var(--font-raleway)] font-light text-[clamp(1.5rem,3vw,2.25rem)] leading-relaxed tracking-tight text-slate-400">
                They built empires on <span className="text-white italic">your</span> data.<br />
                <span className="text-slate-500">It's time to build your own.</span>
              </p>
            </div>

            {/* Call to Action Button */}
            <div className="mt-20 mb-8 flex justify-center">
              <a href="/build">
                <button className="group relative px-16 py-7 bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 rounded-full font-[var(--font-inter)] font-semibold text-[clamp(1.5rem,3vw,2rem)] tracking-[0.2em] text-white shadow-2xl shadow-pink-500/40 hover:shadow-pink-500/60 hover:scale-105 transition-all duration-700 ease-out overflow-hidden">
                  <span className="relative z-10">BUILD</span>
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer"></span>
                  <span className="absolute inset-0 animate-pulse bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 opacity-30"></span>
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
