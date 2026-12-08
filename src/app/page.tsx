"use client";

import { useState, useEffect } from "react";

const services = [
  {
    number: "01",
    title: "Public Relations (PR)",
    description: "Build credibility and meaningful narratives for your business.",
    icon: "✦",
  },
  {
    number: "02",
    title: "Social Media Management",
    description: "Strategic content that builds community and drives engagement.",
    icon: "◈",
  },
  {
    number: "03",
    title: "Digital Marketing",
    description: "Data-driven campaigns designed to deliver real business outcomes.",
    icon: "↗",
  },
  {
    number: "04",
    title: "Web Development",
    description: "Premium, responsive websites that convert visitors into clients.",
    icon: "⌘",
  },
  {
    number: "05",
    title: "Business Consultancy",
    description: "Strategic guidance to scale your business operations effectively.",
    icon: "◎",
  },
];

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const whatsapp = "https://wa.me/91XXXXXXXXXX?text=Hi%20HB%20MEDIA%2C%20I%20want%20to%20grow%20my%20business.";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-slate-900 selection:bg-[#0021A5] selection:text-white">
      {/* Navigation */}
      <nav
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white/80 py-4 shadow-sm backdrop-blur-md" : "bg-transparent py-6"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          <a href="#" className="group text-2xl font-black tracking-tight">
            HB<span className="text-[#0021A5] transition-colors group-hover:text-[#D4AF37]">.</span> MEDIA
          </a>

          {/* Desktop Menu */}
          <div className="hidden items-center gap-8 text-sm font-semibold tracking-wide text-slate-600 md:flex">
            <a href="#home" className="transition-colors hover:text-[#0021A5]">HOME</a>
            <a href="#about" className="transition-colors hover:text-[#0021A5]">ABOUT</a>
            <a href="#services" className="transition-colors hover:text-[#0021A5]">SERVICES</a>
            <a href="#founders" className="transition-colors hover:text-[#0021A5]">FOUNDERS</a>
            <a href="#contact" className="transition-colors hover:text-[#0021A5]">CONTACT</a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full bg-[#0021A5] px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-blue-900 hover:shadow-lg hover:shadow-blue-200 active:scale-95 md:block"
            >
              Let&apos;s Talk ↗
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-[#0021A5] md:hidden"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <div
          className={`absolute inset-x-0 top-full flex flex-col gap-6 bg-white px-6 py-10 shadow-xl transition-all duration-300 md:hidden ${
            isMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-10 opacity-0 pointer-events-none"
          }`}
        >
          <a href="#home" onClick={() => setIsMenuOpen(false)} className="text-xl font-bold text-slate-800">Home</a>
          <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-xl font-bold text-slate-800">About</a>
          <a href="#services" onClick={() => setIsMenuOpen(false)} className="text-xl font-bold text-slate-800">Services</a>
          <a href="#founders" onClick={() => setIsMenuOpen(false)} className="text-xl font-bold text-slate-800">Founders</a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-xl font-bold text-slate-800">Contact</a>
          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="mt-4 rounded-full bg-[#0021A5] py-4 text-center font-bold text-white"
          >
            Let&apos;s Talk ↗
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative flex min-h-screen items-center px-6 pt-20 lg:px-10">
        <div className="absolute -left-32 top-1/4 h-[500px] w-[500px] rounded-full bg-blue-50 opacity-60 blur-[120px]" />
        <div className="absolute -right-32 bottom-1/4 h-[400px] w-[400px] rounded-full bg-amber-50/50 opacity-60 blur-[100px]" />

        <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div className="relative z-10">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-100 bg-blue-50/50 px-5 py-2 text-sm font-bold text-[#0021A5]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0021A5] opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0021A5]"></span>
              </span>
              FULL-SERVICE MEDIA & GROWTH AGENCY
            </div>
            <h1 className="text-5xl font-black leading-[1.1] tracking-tight sm:text-7xl lg:text-8xl">
              Turning <br />
              <span className="bg-gradient-to-r from-[#0021A5] to-blue-600 bg-clip-text text-transparent">Businesses</span> <br />
              Into Brands.
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-slate-600 sm:text-xl">
              HB MEDIA is your dedicated partner in scale. We merge creative vision with strategic operational excellence to build market-leading brands.
            </p>
            <div className="mt-12 flex flex-wrap gap-5">
              <a href={whatsapp} target="_blank" rel="noreferrer" className="group rounded-full bg-[#0021A5] px-10 py-5 font-bold text-white shadow-xl shadow-blue-200 transition-all hover:-translate-y-1 hover:bg-blue-900 active:scale-95">
                Scale Your Brand ↗
              </a>
              <a href="#services" className="rounded-full border-2 border-slate-200 px-10 py-5 font-bold transition-all hover:border-[#0021A5] hover:text-[#0021A5] active:scale-95">
                Our Services
              </a>
            </div>

            <div className="mt-16 grid grid-cols-3 gap-8 border-t border-slate-100 pt-10">
              <div><p className="text-2xl font-black text-slate-900">PR</p><p className="text-xs font-bold uppercase tracking-widest text-slate-400">Relations</p></div>
              <div><p className="text-2xl font-black text-slate-900">SMM</p><p className="text-xs font-bold uppercase tracking-widest text-slate-400">Marketing</p></div>
              <div><p className="text-2xl font-black text-slate-900">WEB</p><p className="text-xs font-bold uppercase tracking-widest text-slate-400">Development</p></div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-10 animate-pulse rounded-[3rem] bg-gradient-to-br from-[#0021A5]/5 via-transparent to-amber-100/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2.5rem] border border-blue-50 bg-white p-1 shadow-2xl shadow-blue-100">
              <div className="rounded-[2.25rem] bg-gradient-to-br from-white to-blue-50/50 p-8 sm:p-12">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1.5">
                    <div className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                    <div className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                    <div className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#0021A5]">HB / STRATEGY</span>
                </div>

                <div className="mt-16">
                  <p className="text-xs font-bold uppercase tracking-[0.4em] text-slate-400">Phase 01 / Direction</p>
                  <h2 className="mt-4 text-4xl font-black leading-tight tracking-tight sm:text-5xl">
                    Your Success.<br />
                    <span className="text-[#0021A5]">Our Mission.</span>
                  </h2>

                  <div className="mt-12 space-y-4">
                    <div className="flex items-center gap-5 rounded-2xl bg-white p-4 shadow-sm transition-transform hover:scale-[1.02]">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#0021A5]">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                      </div>
                      <div>
                        <p className="text-sm font-black">Strategic Growth</p>
                        <p className="text-[11px] font-medium text-slate-500 uppercase tracking-widest">Revenue focused</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-5 rounded-2xl bg-[#0021A5] p-4 shadow-xl shadow-blue-100 transition-transform hover:scale-[1.02] text-white">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="14.31" y1="8" x2="20.05" y2="17.94"></line><line x1="9.69" y1="8" x2="21.17" y2="8"></line><line x1="7.38" y1="12" x2="13.12" y2="2.06"></line><line x1="9.69" y1="16" x2="3.95" y2="6.06"></line><line x1="14.31" y1="16" x2="2.83" y2="16"></line><line x1="16.62" y1="12" x2="10.88" y2="21.94"></line></svg>
                      </div>
                      <div>
                        <p className="text-sm font-black">Market Domination</p>
                        <p className="text-[11px] font-medium text-blue-200 uppercase tracking-widest">Brand Authority</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-16 flex items-center justify-between border-t border-slate-100 pt-6">
                  <div className="flex -space-x-3">
                    <div className="h-9 w-9 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold">AG</div>
                    <div className="h-9 w-9 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold">RS</div>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Trusted by Local Brands</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative overflow-hidden bg-slate-50 py-32 lg:py-48">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="inline-block rounded-lg bg-blue-100/50 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.3em] text-[#0021A5]">ABOUT HB MEDIA</div>
              <h2 className="mt-8 text-4xl font-black leading-[1.1] sm:text-6xl">
                We turn your business <br />
                <span className="text-[#0021A5]">into a brand.</span>
              </h2>
              <div className="mt-10 h-1.5 w-24 rounded-full bg-[#D4AF37]" />
            </div>
            <div className="space-y-8">
              <p className="text-xl leading-relaxed text-slate-600">
                HB MEDIA is a premium, full-service agency dedicated to the evolution of business. We bridge the gap between where you are and where you want to be through creative direction and strategic operations.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="text-3xl font-black text-[#0021A5]">UP</h4>
                  <p className="mt-1 text-xs font-bold uppercase tracking-widest text-slate-400">Headquarters</p>
                </div>
                <div>
                  <h4 className="text-3xl font-black text-[#0021A5]">Premium</h4>
                  <p className="mt-1 text-xs font-bold uppercase tracking-widest text-slate-400">Service Level</p>
                </div>
              </div>
              <p className="text-slate-500">
                Founded by Abhi Gupta and Rishabh Singh, our agency focuses on high-impact growth for businesses in Uttar Pradesh and across India.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 lg:py-48">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <div className="inline-block rounded-lg bg-slate-100 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.3em] text-slate-500">OUR EXPERTISE</div>
            <h2 className="mt-8 text-4xl font-black leading-tight sm:text-6xl">
              Comprehensive solutions <br />
              for modern <span className="text-[#0021A5]">expansion.</span>
            </h2>
          </div>

          <div className="mt-24 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => (
              <div
                key={service.number}
                className={`group relative overflow-hidden rounded-[2.5rem] border border-slate-100 p-10 transition-all duration-500 hover:border-[#0021A5]/10 hover:shadow-2xl hover:shadow-blue-100 ${
                  idx === 1 ? "bg-slate-900 text-white" : "bg-white"
                }`}
              >
                <div className={`mb-12 flex h-16 w-16 items-center justify-center rounded-2xl text-3xl transition-transform duration-500 group-hover:scale-110 ${
                  idx === 1 ? "bg-white/10 text-[#D4AF37]" : "bg-blue-50 text-[#0021A5]"
                }`}>
                  {service.icon}
                </div>
                <span className={`text-xs font-black tracking-[0.3em] ${idx === 1 ? "text-slate-500" : "text-slate-300"}`}>
                  {service.number}
                </span>
                <h3 className="mt-4 text-2xl font-black">{service.title}</h3>
                <p className={`mt-5 leading-relaxed ${idx === 1 ? "text-slate-400" : "text-slate-500"}`}>
                  {service.description}
                </p>

                <div className={`mt-10 flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-opacity duration-300 group-hover:opacity-100 opacity-0 ${
                  idx === 1 ? "text-[#D4AF37]" : "text-[#0021A5]"
                }`}>
                  Enquire More ↗
                </div>
              </div>
            ))}

            {/* CTA Box */}
            <div className="flex flex-col justify-center rounded-[2.5rem] bg-[#0021A5] p-10 text-white">
              <h3 className="text-2xl font-black leading-tight">Need a custom <br />growth strategy?</h3>
              <p className="mt-4 text-sm text-blue-200">Every business is unique. We build tailored roadmaps for your specific goals.</p>
              <a href={whatsapp} target="_blank" rel="noreferrer" className="mt-8 flex w-fit items-center justify-center rounded-full bg-white px-8 py-3 text-sm font-black text-[#0021A5] transition-transform hover:scale-105">
                START NOW
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="bg-slate-950 py-32 text-white lg:py-48">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-20 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="inline-block rounded-lg bg-white/5 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.3em] text-[#D4AF37]">OUR METHOD</div>
              <h2 className="mt-8 text-4xl font-black leading-tight sm:text-6xl">
                Strategic growth <br />
                built on <span className="text-blue-500">Trust.</span>
              </h2>
              <p className="mt-10 max-w-md text-lg text-slate-400">
                We don&apos;t just run campaigns. We build systems that consistently deliver ROI and brand equity.
              </p>
            </div>
            <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
              {[
                ["01", "Creative Direction", "Leading artistic and operational excellence."],
                ["02", "Strategic Growth", "Spearheading high-impact business expansion."],
                ["03", "Data-Driven", "Guided by metrics, verified by real-world results."],
                ["04", "Human-Centric", "Deep client relationships and clear communication."],
              ].map(([number, title, description]) => (
                <div key={number} className="group relative">
                  <span className="text-5xl font-black text-white/5 transition-colors group-hover:text-[#D4AF37]/10">{number}</span>
                  <h3 className="mt-2 text-lg font-black">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-500">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section id="founders" className="relative overflow-hidden py-32 lg:py-48">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="text-center">
            <div className="inline-block rounded-lg bg-blue-50 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.3em] text-[#0021A5]">LEADERSHIP</div>
            <h2 className="mt-8 text-4xl font-black sm:text-6xl text-slate-900">The Minds Behind <br />HB MEDIA.</h2>
          </div>

          <div className="mt-24 grid gap-10 md:grid-cols-2">
            <div className="group relative overflow-hidden rounded-[3rem] bg-slate-50 p-12 transition-all duration-500 hover:bg-white hover:shadow-2xl hover:shadow-blue-50">
              <div className="absolute top-0 right-0 p-10 text-7xl font-black text-slate-100 transition-colors group-hover:text-blue-50">AG</div>
              <h3 className="relative z-10 text-3xl font-black">Abhi Gupta</h3>
              <p className="relative z-10 mt-1 font-bold text-[#0021A5] uppercase tracking-widest text-[11px]">Founder | Creative Direction</p>
              <div className="mt-8 h-1 w-12 rounded-full bg-[#D4AF37] transition-all group-hover:w-24" />
              <p className="mt-8 text-lg leading-relaxed text-slate-600">
                Abhi leads our artistic vision and operational frameworks, ensuring every project meets our premium standard of excellence.
              </p>
            </div>

            <div className="group relative overflow-hidden rounded-[3rem] bg-slate-50 p-12 transition-all duration-500 hover:bg-white hover:shadow-2xl hover:shadow-blue-50">
              <div className="absolute top-0 right-0 p-10 text-7xl font-black text-slate-100 transition-colors group-hover:text-blue-50">RS</div>
              <h3 className="relative z-10 text-3xl font-black">Rishabh Singh</h3>
              <p className="relative z-10 mt-1 font-bold text-[#0021A5] uppercase tracking-widest text-[11px]">Co-Founder | Business Strategy</p>
              <div className="mt-8 h-1 w-12 rounded-full bg-[#D4AF37] transition-all group-hover:w-24" />
              <p className="mt-8 text-lg leading-relaxed text-slate-600">
                Rishabh spearheads business strategy and growth, crafting sustainable paths for our clients to dominate their markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-6 pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[3rem] bg-[#0021A5] relative">
          {/* Decorative elements */}
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-400 opacity-20 blur-3xl" />
          <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-white opacity-10 blur-3xl" />

          <div className="relative z-10 grid gap-16 lg:grid-cols-2 px-8 py-20 sm:px-20 lg:py-24">
            <div>
              <div className="inline-block rounded-lg bg-white/10 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.3em] text-white/80">CONTACT US</div>
              <h2 className="mt-8 text-4xl font-black leading-tight text-white sm:text-6xl">
                Ready to make <br />
                the leap?
              </h2>
              <p className="mt-8 text-lg text-blue-100 max-w-md">
                Join our roster of elite clients and start turning your business into a market-leading brand today.
              </p>

              <div className="mt-12 space-y-6">
                <div className="flex items-center gap-4 text-white">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  </div>
                  <span className="font-bold">Connect via WhatsApp</span>
                </div>
                <div className="flex items-center gap-4 text-white">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                  </div>
                  <span className="font-bold">hbmedia.inquiry@gmail.com</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[2rem] p-8 sm:p-12 shadow-2xl">
              <h3 className="text-2xl font-black text-slate-900">Enquire Now</h3>
              <form className="mt-8 space-y-6" onSubmit={(e) => {
                e.preventDefault();
                window.open(whatsapp, '_blank');
              }}>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Full Name</label>
                  <input required type="text" className="mt-2 w-full border-b border-slate-200 py-3 text-sm focus:border-[#0021A5] focus:outline-none" placeholder="John Doe" />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Business Email</label>
                  <input required type="email" className="mt-2 w-full border-b border-slate-200 py-3 text-sm focus:border-[#0021A5] focus:outline-none" placeholder="john@business.com" />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Your Message</label>
                  <textarea required className="mt-2 w-full border-b border-slate-200 py-3 text-sm focus:border-[#0021A5] focus:outline-none" rows={3} placeholder="How can we help you grow?"></textarea>
                </div>
                <button type="submit" className="w-full rounded-xl bg-[#0021A5] py-5 font-black text-white shadow-lg shadow-blue-100 transition-transform active:scale-95">
                  SEND MESSAGE ↗
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 px-6 py-20 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-12 text-center md:flex-row md:text-left">
          <div className="max-w-xs">
            <p className="text-2xl font-black">HB<span className="text-[#0021A5]">.</span> MEDIA</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-500">
              Premium agency specializing in PR, strategic growth, and digital dominance for modern brands.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-16">
            <div className="space-y-4">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">NAVIGATION</p>
              <ul className="space-y-2 text-sm font-bold text-slate-600">
                <li><a href="#home" className="hover:text-[#0021A5]">Home</a></li>
                <li><a href="#about" className="hover:text-[#0021A5]">About</a></li>
                <li><a href="#services" className="hover:text-[#0021A5]">Services</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">LEGAL</p>
              <ul className="space-y-2 text-sm font-bold text-slate-600">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-20 max-w-7xl border-t border-slate-100 pt-10 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">
            © 2024 HB MEDIA. TURNING BUSINESSES INTO BRANDS.
          </p>
        </div>
      </footer>
    </main>
  );
}
