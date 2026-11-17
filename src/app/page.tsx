
const services = [
  {
    number: "01",
    title: "Social Media Marketing",
    description: "Build a strong online presence and turn followers into loyal customers.",
    icon: "✦",
  },
  {
    number: "02",
    title: "Reels & Video Production",
    description: "Creative short-form videos that capture attention and grow your brand.",
    icon: "▶",
  },
  {
    number: "03",
    title: "Graphic Design",
    description: "Eye-catching posts, banners and brand creatives that stand out.",
    icon: "◈",
  },
  {
    number: "04",
    title: "Meta & Google Ads",
    description: "Reach the right audience with campaigns designed for real results.",
    icon: "↗",
  },
  {
    number: "05",
    title: "Website Development",
    description: "Modern, responsive websites that make your business look professional.",
    icon: "⌘",
  },
  {
    number: "06",
    title: "Google Business Profile",
    description: "Help local customers discover your business on Google.",
    icon: "◎",
  },
];

const packages = [
  {
    name: "Starter",
    price: "₹4,999",
    description: "For businesses starting their digital journey.",
    features: ["Social media management", "4 reels per month", "8 graphic posts", "Basic content planning"],
  },
  {
    name: "Growth",
    price: "₹9,999",
    description: "For brands ready to grow consistently.",
    popular: true,
    features: ["Everything in Starter", "8 reels per month", "12 graphic posts", "Monthly performance report", "Content strategy"],
  },
  {
    name: "Premium",
    price: "₹19,999",
    description: "For ambitious brands looking to scale.",
    features: ["Everything in Growth", "12 reels per month", "Professional shoot planning", "Advanced strategy", "Priority support"],
  },
];

export default function Home() {
  const whatsapp = "https://wa.me/91XXXXXXXXXX?text=Hi%20HB%20Marketing%2C%20I%20want%20to%20grow%20my%20business.";

  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <a href="#" className="text-2xl font-black tracking-tight">
          HB<span className="text-blue-600">.</span> MARKETING
        </a>
        <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <a href="#home" className="hover:text-blue-600">Home</a>
          <a href="#about" className="hover:text-blue-600">About</a>
          <a href="#services" className="hover:text-blue-600">Services</a>
          <a href="#pricing" className="hover:text-blue-600">Pricing</a>
          <a href="#contact" className="hover:text-blue-600">Contact</a>
        </div>
        <a href={whatsapp} target="_blank" rel="noreferrer" className="rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
          Let&apos;s Talk ↗
        </a>
      </nav>

      <section id="home" className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-24 pt-20 lg:grid-cols-2 lg:px-10 lg:pb-32 lg:pt-28">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-blue-100 opacity-60 blur-3xl" />
        <div className="relative z-10">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            DIGITAL GROWTH & CREATIVE AGENCY
          </div>
          <h1 className="max-w-3xl text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            We Make
            <span className="block text-blue-600">Brands Grow.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
            Your business deserves to be seen. We combine creativity, strategy and digital marketing to help brands build their presence and reach more customers.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href={whatsapp} target="_blank" rel="noreferrer" className="rounded-full bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700">
              Start Your Growth Journey ↗
            </a>
            <a href="#services" className="rounded-full border border-slate-200 px-7 py-4 font-semibold transition hover:border-blue-600 hover:text-blue-600">
              Explore Services
            </a>
          </div>
          <div className="mt-12 flex flex-wrap gap-10 border-t border-slate-200 pt-8">
            <div><p className="text-2xl font-black">Creative</p><p className="mt-1 text-sm text-slate-500">Ideas that connect</p></div>
            <div><p className="text-2xl font-black">Strategic</p><p className="mt-1 text-sm text-slate-500">Growth with a plan</p></div>
            <div><p className="text-2xl font-black">Digital</p><p className="mt-1 text-sm text-slate-500">Made for modern brands</p></div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute -inset-5 rounded-[3rem] bg-gradient-to-br from-blue-100 via-white to-indigo-100 blur-xl" />
          <div className="relative rounded-[2rem] border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-7 shadow-2xl shadow-blue-100 sm:p-10">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold tracking-widest text-blue-700">HB / CREATIVE STUDIO</span>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-green-600">● READY TO GROW</span>
            </div>
            <div className="mt-14">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Think bigger. Grow smarter.</p>
              <h2 className="mt-4 text-5xl font-black leading-tight tracking-tight">Your Brand.<br /><span className="text-blue-600">Our Mission.</span></h2>
              <div className="mt-10 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-blue-600 p-5 text-white">
                  <p className="text-3xl font-black">01</p>
                  <p className="mt-2 text-sm text-blue-100">Creative strategy</p>
                </div>
                <div className="rounded-2xl bg-white p-5">
                  <p className="text-3xl font-black text-slate-900">02</p>
                  <p className="mt-2 text-sm text-slate-500">Digital presence</p>
                </div>
                <div className="rounded-2xl bg-white p-5">
                  <p className="text-3xl font-black text-slate-900">03</p>
                  <p className="mt-2 text-sm text-slate-500">Brand identity</p>
                </div>
                <div className="rounded-2xl bg-slate-900 p-5 text-white">
                  <p className="text-3xl font-black">04</p>
                  <p className="mt-2 text-sm text-slate-300">Business growth</p>
                </div>
              </div>
            </div>
            <div className="mt-8 flex items-center justify-between border-t border-blue-100 pt-5 text-sm font-semibold text-slate-500">
              <span>WE MAKE BRANDS GROW.</span><span className="text-xl text-blue-600">↗</span>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="bg-slate-50 px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-bold tracking-[0.2em] text-blue-600">WHO WE ARE</p>
            <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">More than marketing.<br />We build <span className="text-blue-600">brands.</span></h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-slate-600">
              HB Marketing is a digital growth and creative agency focused on helping businesses stand out online. From content creation to digital campaigns, we bring your ideas to life with a clear strategy.
            </p>
            <p className="mt-5 leading-7 text-slate-500">
              Whether you are a local business or an ambitious growing brand, we help you take the next step in your digital journey.
            </p>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-bold tracking-[0.2em] text-blue-600">WHAT WE DO</p>
          <h2 className="mt-4 text-4xl font-black sm:text-5xl">Services that move<br />your brand forward.</h2>
          <p className="mt-5 leading-7 text-slate-500">Everything your business needs to create a powerful digital presence.</p>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.number} className="group rounded-3xl border border-slate-200 p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100">
              <div className="flex items-center justify-between">
                <span className="text-3xl text-blue-600">{service.icon}</span>
                <span className="text-sm font-bold text-slate-300">{service.number}</span>
              </div>
              <h3 className="mt-9 text-xl font-bold">{service.title}</h3>
              <p className="mt-3 leading-7 text-slate-500">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-950 px-6 py-24 text-white lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-bold tracking-[0.2em] text-blue-400">WHY HB MARKETING</p>
            <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">Your growth is<br />our <span className="text-blue-400">priority.</span></h2>
          </div>
          <div className="grid gap-7 sm:grid-cols-2">
            {[
              ["01", "Creative thinking", "Fresh ideas designed around your brand."],
              ["02", "Clear strategy", "A thoughtful plan for every campaign."],
              ["03", "Personal support", "Direct communication and collaboration."],
              ["04", "Growth mindset", "We focus on meaningful business goals."],
            ].map(([number, title, description]) => (
              <div key={number} className="border-t border-slate-700 pt-5">
                <span className="text-sm font-bold text-blue-400">{number}</span>
                <h3 className="mt-3 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="bg-slate-50 px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold tracking-[0.2em] text-blue-600">SIMPLE PRICING</p>
            <h2 className="mt-4 text-4xl font-black sm:text-5xl">Choose your growth plan.</h2>
            <p className="mt-5 leading-7 text-slate-500">Flexible starting packages for businesses at different stages.</p>
          </div>
          <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
            {packages.map((plan) => (
              <div key={plan.name} className={`relative rounded-3xl border bg-white p-8 ${plan.popular ? "border-blue-600 shadow-2xl shadow-blue-100" : "border-slate-200"}`}>
                {plan.popular && <span className="absolute -top-4 left-8 rounded-full bg-blue-600 px-4 py-2 text-xs font-bold text-white">MOST POPULAR</span>}
                <h3 className="text-2xl font-black">{plan.name}</h3>
                <p className="mt-3 min-h-12 text-sm leading-6 text-slate-500">{plan.description}</p>
                <p className="mt-7 text-4xl font-black">{plan.price}<span className="text-sm font-medium text-slate-400"> / month</span></p>
                <div className="my-8 h-px bg-slate-200" />
                <ul className="space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm text-slate-600"><span className="font-bold text-blue-600">✓</span>{feature}</li>
                  ))}
                </ul>
                <a href={whatsapp} target="_blank" rel="noreferrer" className={`mt-9 block rounded-full px-5 py-4 text-center text-sm font-bold transition ${plan.popular ? "bg-blue-600 text-white hover:bg-blue-700" : "border border-slate-200 hover:border-blue-600 hover:text-blue-600"}`}>
                  Enquire Now ↗
                </a>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-xs text-slate-400">Packages are indicative starting prices. Final scope and advertising spend can be discussed separately.</p>
        </div>
      </section>

      <section id="contact" className="px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-blue-600 px-8 py-16 text-center text-white sm:px-16">
          <p className="text-sm font-bold tracking-[0.2em] text-blue-100">LET&apos;S WORK TOGETHER</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-black leading-tight sm:text-6xl">Ready to make your brand grow?</h2>
          <p className="mx-auto mt-6 max-w-xl leading-7 text-blue-100">Tell us about your business and let&apos;s create something meaningful together.</p>
          <a href={whatsapp} target="_blank" rel="noreferrer" className="mt-9 inline-flex rounded-full bg-white px-8 py-4 font-bold text-blue-700 transition hover:-translate-y-1 hover:bg-blue-50">
            Chat With Us on WhatsApp ↗
          </a>
        </div>
      </section>

      <footer className="border-t border-slate-200 px-6 py-9 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xl font-black">HB<span className="text-blue-600">.</span> MARKETING</p>
            <p className="mt-1 text-sm text-slate-500">We Make Brands Grow.</p>
          </div>
          <p className="text-sm text-slate-400">© 2024 HB Marketing. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
