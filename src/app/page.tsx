"use client";

import Image from "next/image";
import { useEffect, useState, useRef, Children, isValidElement } from "react";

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

const approachItems = [
  {
    number: "01",
    title: "Creative Direction",
    description: "Leading artistic vision and operational excellence.",
  },
  {
    number: "02",
    title: "Strategic Growth",
    description: "Spearheading high-impact business expansion.",
  },
  {
    number: "03",
    title: "Data-Driven",
    description: "Guided by metrics, verified by real-world results.",
  },
  {
    number: "04",
    title: "Human-Centric",
    description: "Deep client relationships and clear communication.",
  },
];

const whatsapp = "https://wa.me/91XXXXXXXXXX?text=Hi%20HB%20MEDIA%2C%20I%20want%20to%20grow%20my%20business.";

// --- Animation utilities ---

const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -40px 0px" };

function useInView(ref: React.RefObject<HTMLDivElement | null>) {
  const [isInView, setIsInView] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const currentRef = ref.current;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setIsInView(true);
            setHasAnimated(true);
          }
        });
      },
      observerOptions
    );
    observer.observe(currentRef);
    return () => observer.unobserve(currentRef);
  }, [hasAnimated]);

  return isInView;
}

// Scroll-reveal wrapper
function ScrollReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref);
  const prefersReducedMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: prefersReducedMotion ? 1 : isInView ? 1 : 0,
        transform: prefersReducedMotion || isInView ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1)${delay > 0 ? ` ${delay}s` : ""}, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)${delay > 0 ? ` ${delay}s` : ""}`,
      }}
    >
      {children}
    </div>
  );
}

// Staggered grid container
function StaggeredGrid({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const items = Children.toArray(children);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref);
  const prefersReducedMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <div ref={ref} className={className}>
      {items.map((child, index) => {
        const staggerDelay = index * 0.1;
        const childClassName = isValidElement<{ className?: string }>(child) ? child.props.className : undefined;
        return (
          <div
            key={index}
            className={childClassName}
            style={{
              opacity: prefersReducedMotion ? 1 : isInView ? 1 : 0,
              transform: prefersReducedMotion || isInView ? "translateY(0)" : "translateY(30px)",
              transition: `opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${staggerDelay}s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${staggerDelay}s`,
            }}
          >
            {child}
          </div>
        );
      })}
    </div>
  );
}

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#070B19] text-slate-100 selection:bg-[#D4AF37] selection:text-slate-950 font-sans">
      {/* ================= Navigation ================= */}
      <nav
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#070B19]/90 py-4 shadow-xl shadow-black/40 backdrop-blur-xl border-b border-white/10"
            : "bg-transparent py-6"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-12">
          <a href="#" className="group flex items-center gap-3">
            <Image
              src="/companylogo.png"
              alt="HB MEDIA"
              width={148}
              height={126}
              className="h-9 md:h-10 w-auto group-hover:scale-105 transition-transform duration-500"
              priority
            />
          </a>

          <div className="hidden items-center gap-8 text-xs font-bold tracking-[0.2em] text-slate-300 md:flex">
            <a href="#home" className="transition-colors hover:text-[#D4AF37]">HOME</a>
            <a href="#about" className="transition-colors hover:text-[#D4AF37]">ABOUT</a>
            <a href="#services" className="transition-colors hover:text-[#D4AF37]">SERVICES</a>
            <a href="#founders" className="transition-colors hover:text-[#D4AF37]">FOUNDERS</a>
            <a href="#contact" className="transition-colors hover:text-[#D4AF37]">CONTACT</a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full bg-gradient-to-r from-[#D4AF37] to-amber-600 px-7 py-3 text-xs font-black uppercase tracking-widest text-slate-950 shadow-lg shadow-amber-500/20 transition-all hover:scale-105 hover:shadow-amber-500/30 active:scale-95 md:block"
            >
              LET&#39;S BUILD ↗
            </a>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white md:hidden transition-all hover:bg-white/20 border border-white/10"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        <div
          className={`absolute inset-x-0 top-full flex flex-col gap-6 bg-[#070B19]/95 backdrop-blur-2xl px-6 py-10 shadow-2xl border-b border-white/10 transition-all duration-500 md:hidden ${
            isMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-10 opacity-0 pointer-events-none"
          }`}
        >
          <a href="#home" onClick={() => setIsMenuOpen(false)} className="text-lg font-bold tracking-widest text-slate-200">HOME</a>
          <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-lg font-bold tracking-widest text-slate-200">ABOUT</a>
          <a href="#services" onClick={() => setIsMenuOpen(false)} className="text-lg font-bold tracking-widest text-slate-200">SERVICES</a>
          <a href="#founders" onClick={() => setIsMenuOpen(false)} className="text-lg font-bold tracking-widest text-slate-200">FOUNDERS</a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-lg font-bold tracking-widest text-slate-200">CONTACT</a>
          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="mt-4 rounded-full bg-gradient-to-r from-[#D4AF37] to-amber-600 py-4 text-center text-xs font-black uppercase tracking-widest text-slate-950 shadow-lg"
          >
            LET&#39;S BUILD ↗
          </a>
        </div>
      </nav>

      {/* ================= Ticker Brand Statement ================= */}
      <div className="relative pt-32 pb-4 bg-[#04060F] border-b border-white/5 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          <div className="flex items-center gap-12 px-6 text-xs font-black tracking-[0.4em] text-slate-400">
            <span>STRATEGY</span>
            <span className="text-[#D4AF37]">✦</span>
            <span>CREATIVITY</span>
            <span className="text-[#D4AF37]">✦</span>
            <span>GROWTH</span>
            <span className="text-[#D4AF37]">✦</span>
            <span>PR & MEDIA</span>
            <span className="text-[#D4AF37]">✦</span>
            <span>DIGITAL EXCELLENCE</span>
            <span className="text-[#D4AF37]">✦</span>
          </div>
          <div className="flex items-center gap-12 px-6 text-xs font-black tracking-[0.4em] text-slate-400" aria-hidden="true">
            <span>STRATEGY</span>
            <span className="text-[#D4AF37]">✦</span>
            <span>CREATIVITY</span>
            <span className="text-[#D4AF37]">✦</span>
            <span>GROWTH</span>
            <span className="text-[#D4AF37]">✦</span>
            <span>PR & MEDIA</span>
            <span className="text-[#D4AF37]">✦</span>
            <span>DIGITAL EXCELLENCE</span>
            <span className="text-[#D4AF37]">✦</span>
          </div>
        </div>
      </div>

      {/* ================= Hero Experience ================= */}
      <section id="home" className="relative flex min-h-[90vh] items-center px-6 pt-16 pb-24 lg:px-12 overflow-hidden">
        {/* Glow & Parallax Background */}
        <div
          className="absolute -left-40 top-1/4 h-[500px] w-[500px] rounded-full bg-[#0021A5]/30 blur-[150px] pointer-events-none transition-transform duration-700 ease-out"
          style={{ transform: `translate(${mousePos.x}px, ${mousePos.y}px)` }}
        />
        <div
          className="absolute -right-40 bottom-1/4 h-[500px] w-[500px] rounded-full bg-[#D4AF37]/10 blur-[150px] pointer-events-none transition-transform duration-700 ease-out"
          style={{ transform: `translate(${-mousePos.x}px, ${-mousePos.y}px)` }}
        />

        <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-12 relative z-10">
          <ScrollReveal className="lg:col-span-7 space-y-10">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs font-extrabold uppercase tracking-[0.25em] text-[#D4AF37] backdrop-blur-md shadow-inner">
              <span className="h-2 w-2 rounded-full bg-[#D4AF37] animate-pulse" />
              INTERNATIONAL CREATIVE AGENCY
            </div>

            <h1 className="text-5xl font-black leading-[1.08] tracking-tight sm:text-7xl lg:text-8xl">
              We Don&apos;t Just Build Brands.<br />
              <span className="bg-gradient-to-r from-white via-blue-200 to-[#D4AF37] bg-clip-text text-transparent">
                We Build Their Future.
              </span>
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl font-normal">
              HB MEDIA is your elite partner in scale. We merge visionary creative direction with rigorous operational execution to build market-dominating brands.
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-4">
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="group relative rounded-full bg-gradient-to-r from-[#0021A5] via-blue-600 to-[#0021A5] px-10 py-5 text-xs font-black uppercase tracking-[0.2em] text-white shadow-2xl shadow-blue-900/50 transition-all hover:scale-105 hover:shadow-blue-700/60 active:scale-95 border border-blue-400/30 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  LET&#39;S BUILD YOUR BRAND <span className="text-[#D4AF37]">↗</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-[#0021A5] opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>

              <a
                href="#services"
                className="rounded-full border border-white/20 bg-white/5 px-9 py-5 text-xs font-black uppercase tracking-[0.2em] text-slate-200 backdrop-blur-md transition-all hover:bg-white/10 hover:border-white/40 active:scale-95"
              >
                Explore Services
              </a>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-6 pt-12 border-t border-white/10 max-w-lg">
              <div>
                <p className="text-3xl font-black text-white">05+</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#D4AF37] mt-1">Core Pillars</p>
              </div>
              <div>
                <p className="text-3xl font-black text-white">100%</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#D4AF37] mt-1">Tailored</p>
              </div>
              <div>
                <p className="text-3xl font-black text-white">Elite</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#D4AF37] mt-1">Standards</p>
              </div>
            </div>
          </ScrollReveal>

          {/* Hero Visual Card / Graphic */}
          <ScrollReveal delay={0.2} className="lg:col-span-5 hidden lg:block">
            <div className="relative mx-auto max-w-md">
              <div className="absolute -inset-1 rounded-[3rem] bg-gradient-to-r from-[#0021A5] to-[#D4AF37] opacity-30 blur-xl animate-pulse" />
              <div className="relative rounded-[2.5rem] border border-white/15 bg-slate-900/80 p-8 backdrop-blur-2xl shadow-2xl shadow-black/80">
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-[#0021A5]" />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#D4AF37]">HB MEDIA LABS</span>
                  </div>
                  <span className="text-xs font-bold text-slate-400">SYS.01</span>
                </div>

                <div className="py-8 space-y-6">
                  <div className="space-y-2">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Active Pipeline</span>
                    <h3 className="text-2xl font-black text-white">Strategic Scaling</h3>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10">
                      <div className="flex items-center gap-3">
                        <span className="text-[#D4AF37]">✦</span>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-200">Public Relations</span>
                      </div>
                      <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">ACTIVE</span>
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10">
                      <div className="flex items-center gap-3">
                        <span className="text-[#D4AF37]">◈</span>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-200">Digital Marketing</span>
                      </div>
                      <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">OPTIMIZED</span>
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-[#0021A5]/40 to-blue-900/40 border border-[#0021A5]/50">
                      <div className="flex items-center gap-3">
                        <span className="text-[#D4AF37]">⌘</span>
                        <span className="text-xs font-bold uppercase tracking-wider text-white">Web Development</span>
                      </div>
                      <span className="text-[10px] font-black text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-1 rounded-full">PREMIUM</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                  <span>Founders: Abhi & Rishabh</span>
                  <span className="text-[#D4AF37] font-bold">EST. 2024</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================= About Experience ================= */}
      <section id="about" className="relative py-32 lg:py-44 bg-[#050814] border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 relative z-10">
          <div className="grid gap-20 lg:grid-cols-2 lg:items-center">
            <ScrollReveal className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.3em] text-[#D4AF37]">
                <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
                ABOUT THE AGENCY
              </div>
              <h2 className="text-4xl font-black leading-[1.15] sm:text-5xl lg:text-6xl text-white">
                We transform ambitious businesses into <span className="text-[#D4AF37]">defining brands.</span>
              </h2>
              <p className="text-lg leading-relaxed text-slate-300">
                HB MEDIA is built on a singular premise: that true market leadership requires the seamless fusion of uncompromised creative direction and ruthless strategic execution.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-4">
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <p className="text-3xl font-black text-white">Vision</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] mt-2">Uncompromising Design</p>
                </div>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <p className="text-3xl font-black text-white">Scale</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] mt-2">Measurable Growth</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2} className="relative">
              <div className="absolute -inset-2 rounded-[2.5rem] bg-gradient-to-tr from-[#0021A5] to-[#D4AF37] opacity-20 blur-xl" />
              <div className="relative rounded-[2rem] border border-white/15 bg-slate-900/90 p-8 sm:p-12 backdrop-blur-xl shadow-2xl space-y-8">
                <h3 className="text-2xl font-black text-white">The HB MEDIA Standard</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-xl bg-[#0021A5]/30 border border-blue-400/30 flex items-center justify-center text-[#D4AF37] shrink-0 font-black text-sm">01</div>
                    <div>
                      <h4 className="text-base font-bold text-white">Strategic Clarity</h4>
                      <p className="text-sm text-slate-400 mt-1">Deep market positioning that separates you from competitors.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-xl bg-[#0021A5]/30 border border-blue-400/30 flex items-center justify-center text-[#D4AF37] shrink-0 font-black text-sm">02</div>
                    <div>
                      <h4 className="text-base font-bold text-white">Creative Distinction</h4>
                      <p className="text-sm text-slate-400 mt-1">World-class visual and narrative storytelling.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-xl bg-[#0021A5]/30 border border-blue-400/30 flex items-center justify-center text-[#D4AF37] shrink-0 font-black text-sm">03</div>
                    <div>
                      <h4 className="text-base font-bold text-white">Relentless Execution</h4>
                      <p className="text-sm text-slate-400 mt-1">Delivering tangible results that compound over time.</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ================= Services Experience ================= */}
      <section id="services" className="relative py-32 lg:py-48 bg-[#070B19] border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 relative z-10">
          <div className="max-w-3xl mb-20">
            <div className="inline-block rounded-full bg-white/5 border border-white/10 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.3em] text-[#D4AF37]">
              OUR EXPERTISE
            </div>
            <h2 className="mt-6 text-4xl font-black leading-tight sm:text-6xl text-white">
              Five core pillars of <span className="text-[#D4AF37]">market dominance.</span>
            </h2>
            <p className="mt-4 text-lg text-slate-400">
              Designed for businesses that demand excellence and refuse to blend in.
            </p>
          </div>

          <StaggeredGrid className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => (
              <div
                key={service.number}
                className={`group relative overflow-hidden rounded-[2.5rem] border p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
                  idx === 1
                    ? "bg-gradient-to-b from-[#0021A5] to-blue-950 border-blue-400/40 text-white shadow-blue-900/50"
                    : "bg-white/5 border-white/10 hover:border-[#D4AF37]/50 hover:bg-white/[0.07]"
                }`}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700 pointer-events-none" />

                <div className="flex items-center justify-between mb-10">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl transition-transform duration-500 group-hover:scale-110 ${
                    idx === 1 ? "bg-white text-[#0021A5]" : "bg-[#0021A5]/40 text-[#D4AF37] border border-blue-400/20"
                  }`}>
                    {service.icon}
                  </div>
                  <span className={`text-xs font-black tracking-[0.3em] ${idx === 1 ? "text-blue-200" : "text-slate-500"}`}>
                    {service.number}
                  </span>
                </div>

                <h3 className="text-2xl font-black text-white group-hover:text-[#D4AF37] transition-colors">
                  {service.title}
                </h3>

                <p className={`mt-4 text-sm leading-relaxed ${idx === 1 ? "text-blue-100" : "text-slate-400"}`}>
                  {service.description}
                </p>

                <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                  <span className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors ${
                    idx === 1 ? "text-[#D4AF37]" : "text-slate-400 group-hover:text-[#D4AF37]"
                  }`}>
                    HB MEDIA SERVICE
                  </span>
                  <span className="text-xs font-bold text-[#D4AF37] group-hover:translate-x-1 transition-transform">
                    ↗
                  </span>
                </div>
              </div>
            ))}

            {/* Custom Strategy CTA Card */}
            <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#121936] to-[#070B19] border border-[#D4AF37]/30 p-8 sm:p-10 flex flex-col justify-between shadow-2xl">
              <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-[#D4AF37] to-amber-600" />
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37]/10 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-[#D4AF37] mb-6">
                  Custom Engagement
                </div>
                <h3 className="text-2xl font-black text-white">Ready for a bespoke roadmap?</h3>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  We formulate custom integrated strategies combining PR, digital marketing, and web development for maximum impact.
                </p>
              </div>

              <div className="mt-8">
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-amber-600 px-7 py-3.5 text-xs font-black uppercase tracking-widest text-slate-950 shadow-lg shadow-amber-500/20 transition-all hover:scale-105 active:scale-95"
                >
                  START CONSULTATION ↗
                </a>
              </div>
            </div>
          </StaggeredGrid>
        </div>
      </section>

      {/* ================= Approach Experience ================= */}
      <section className="py-32 bg-[#04060F] border-t border-white/5 relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 relative z-10">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <ScrollReveal className="space-y-6">
              <div className="inline-block rounded-full bg-white/5 border border-white/10 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.3em] text-[#D4AF37]">
                OUR METHODOLOGY
              </div>
              <h2 className="text-4xl font-black sm:text-5xl text-white">
                Engineered for <span className="text-[#D4AF37]">sustained authority.</span>
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                Every client partnership follows our proven four-stage framework designed to eliminate guesswork and maximize ROI.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <div className="grid gap-6 sm:grid-cols-2">
                {approachItems.map((item) => (
                  <div key={item.number} className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-[#D4AF37]/40 transition-all group">
                    <span className="text-3xl font-black text-[#D4AF37]/60 group-hover:text-[#D4AF37] transition-colors">{item.number}</span>
                    <h3 className="text-xl font-black text-white mt-4">{item.title}</h3>
                    <p className="text-sm text-slate-400 mt-2 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ================= Founders Experience ================= */}
      <section id="founders" className="py-32 lg:py-48 bg-[#070B19] border-t border-white/5 relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="inline-block rounded-full bg-white/5 border border-white/10 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.3em] text-[#D4AF37]">
              EXECUTIVE LEADERSHIP
            </div>
            <h2 className="mt-6 text-4xl font-black sm:text-6xl text-white">
              The Minds Behind <span className="text-[#D4AF37]">HB MEDIA.</span>
            </h2>
            <div className="mt-6 h-1 w-24 mx-auto rounded-full bg-gradient-to-r from-[#0021A5] to-[#D4AF37]" />
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            {/* Abhi Gupta */}
            <ScrollReveal className="group relative rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-white/[0.07] to-transparent p-8 sm:p-10 backdrop-blur-xl transition-all hover:border-[#D4AF37]/40 hover:shadow-2xl hover:shadow-black/60">
              <div className="relative mb-8 overflow-hidden rounded-[2rem] aspect-[4/5] bg-slate-900 border border-white/10">
                <Image
                  src="/founders/abhi-gupta.png"
                  alt="Abhi Gupta, Founder of HB MEDIA"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070B19] via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-5 right-5 z-20 px-4 py-2 rounded-xl bg-[#0021A5]/90 backdrop-blur-md text-white border border-white/20 shadow-lg">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#D4AF37]">Founder</span>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-3xl font-black text-white">Abhi Gupta</h3>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">Creative Direction & Operations</p>
                <p className="text-slate-300 leading-relaxed text-sm pt-2">
                  Abhi leads our artistic vision and operational frameworks, ensuring every project meets our uncompromised standard of excellence.
                </p>
              </div>
            </ScrollReveal>

            {/* Rishabh Singh */}
            <ScrollReveal delay={0.2} className="group relative rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-white/[0.07] to-transparent p-8 sm:p-10 backdrop-blur-xl transition-all hover:border-[#D4AF37]/40 hover:shadow-2xl hover:shadow-black/60">
              <div className="relative mb-8 overflow-hidden rounded-[2rem] aspect-[4/5] bg-slate-900 border border-white/10">
                <Image
                  src="/founders/rishabh-singh.png"
                  alt="Rishabh Singh, Co-Founder of HB MEDIA"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070B19] via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-5 right-5 z-20 px-4 py-2 rounded-xl bg-[#0021A5]/90 backdrop-blur-md text-white border border-white/20 shadow-lg">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#D4AF37]">Co-Founder</span>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-3xl font-black text-white">Rishabh Singh</h3>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">Business Strategy & Growth</p>
                <p className="text-slate-300 leading-relaxed text-sm pt-2">
                  Rishabh spearheads business strategy and growth, crafting sustainable paths for our clients to dominate their respective markets.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ================= Contact Experience ================= */}
      <section id="contact" className="py-24 px-6 lg:px-12 bg-[#070B19]">
        <div className="mx-auto max-w-7xl rounded-[3rem] bg-gradient-to-br from-[#0021A5] via-blue-900 to-[#070B19] border border-white/15 p-10 sm:p-20 relative overflow-hidden shadow-2xl shadow-black/80">
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#D4AF37]/20 blur-[120px] pointer-events-none" />

          <div className="grid gap-16 lg:grid-cols-2 relative z-10 items-center">
            <ScrollReveal className="space-y-8">
              <div className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.3em] text-[#D4AF37]">
                INITIATE CONTACT
              </div>
              <h2 className="text-4xl font-black sm:text-6xl text-white leading-tight">
                Ready to elevate <br />
                your brand?
              </h2>
              <p className="text-lg text-blue-100 max-w-md leading-relaxed">
                Connect with our team to discuss your growth objectives. We respond to all serious enquiries within 24 hours.
              </p>

              <div className="space-y-5 pt-4">
                <div className="flex items-center gap-4 text-white">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 border border-white/20 shrink-0">
                    ✦
                  </div>
                  <div>
                    <p className="font-bold text-white">Direct WhatsApp Consultation</p>
                    <p className="text-xs text-blue-200 uppercase tracking-widest mt-1">Fast Response</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-white">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 border border-white/20 shrink-0">
                    ✉
                  </div>
                  <div>
                    <p className="font-bold text-white">hbmedia.inquiry@gmail.com</p>
                    <p className="text-xs text-blue-200 uppercase tracking-widest mt-1">Official Inbox</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <div className="bg-[#070B19]/90 backdrop-blur-2xl rounded-[2rem] border border-white/15 p-8 sm:p-12 shadow-2xl">
                <h3 className="text-2xl font-black text-white mb-2">Enquire Now</h3>
                <p className="text-xs text-slate-400 mb-8 uppercase tracking-widest">Submit your project details</p>

                <form
                  className="space-y-6"
                  onSubmit={(e) => {
                    e.preventDefault();
                    window.open(whatsapp, "_blank");
                  }}
                >
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-2">Full Name</label>
                    <input
                      required
                      type="text"
                      className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3.5 text-sm text-white placeholder-slate-500 focus:border-[#D4AF37] focus:outline-none transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-2">Business Email</label>
                    <input
                      required
                      type="email"
                      className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3.5 text-sm text-white placeholder-slate-500 focus:border-[#D4AF37] focus:outline-none transition-all"
                      placeholder="john@company.com"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-2">Your Message</label>
                    <textarea
                      required
                      rows={3}
                      className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3.5 text-sm text-white placeholder-slate-500 focus:border-[#D4AF37] focus:outline-none transition-all resize-none"
                      placeholder="Tell us about your growth goals..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-600 py-4 text-xs font-black uppercase tracking-widest text-slate-950 shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02] active:scale-95"
                  >
                    SEND MESSAGE VIA WHATSAPP ↗
                  </button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ================= Footer ================= */}
      <footer className="border-t border-white/10 bg-[#04060F] px-6 py-20 lg:px-12 text-slate-400">
        <div className="mx-auto max-w-7xl flex flex-col items-center justify-between gap-12 text-center md:flex-row md:text-left">
          <div className="max-w-sm space-y-4">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <Image
                src="/companylogo.png"
                alt="HB MEDIA"
                width={148}
                height={126}
                className="h-8 md:h-9 w-auto"
              />
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              Premium international creative agency specializing in PR, strategic growth, and digital dominance for modern brands.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-12 text-xs font-bold tracking-widest uppercase">
            <a href="#home" className="hover:text-[#D4AF37] transition-colors">Home</a>
            <a href="#about" className="hover:text-[#D4AF37] transition-colors">About</a>
            <a href="#services" className="hover:text-[#D4AF37] transition-colors">Services</a>
            <a href="#founders" className="hover:text-[#D4AF37] transition-colors">Founders</a>
            <a href="#contact" className="hover:text-[#D4AF37] transition-colors">Contact</a>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-7xl border-t border-white/5 pt-8 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500">
            © 2024 HB MEDIA. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    </main>
  );
}
