import Image from "next/image";
import CountUp from "@/components/CountUp";

const NAV_LINKS = ["Benefits", "Program", "Process", "FAQ"];

const BENEFITS = [
  {
    img: "/assets/90-100-Rehab.png",
    imgAlt: "90% Purchase + 100% Rehab",
    title: "90% Purchase + 100% Rehab",
    desc: "Finance up to 90% of acquisition and 100% of renovation costs — maximize your leverage on every deal.",
  },
  {
    img: "/assets/75-ARV.png",
    imgAlt: "Up to 75% ARV",
    title: "Up to 75% ARV",
    desc: "Loans based on after-repair value so you can capitalize on the full upside of your investment.",
  },
  {
    img: "/assets/48-Hour-Closing.png",
    imgAlt: "Close in 48 Hours",
    title: "Close in 48 Hours",
    desc: "From a complete file to funded — move fast and beat the competition to the best deals on the market.",
  },
  {
    img: "/assets/No-Appraisal.png",
    imgAlt: "No Appraisal Required",
    title: "No Appraisal Required",
    desc: "Skip the delays. We underwrite based on the deal — not a third-party appraisal timeline.",
  },
  {
    img: "/assets/24-Hour-Reimburse.png",
    imgAlt: "24-Hour Draw Reimbursements",
    title: "24-Hour Draw Reimbursements",
    desc: "Quick rehab draws keep your project moving without cash flow interruptions or sourcing delays.",
  },
  {
    img: "/assets/No-Contract.png",
    imgAlt: "No Contract to Get Approved",
    title: "No Contract to Get Approved",
    desc: "Get pre-approved before you have a property under contract — be ready to move the moment a deal appears.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Submit Application",
    desc: "Complete our streamlined application — no tax returns or income verification required.",
  },
  {
    step: "02",
    title: "Get Pre-Approved",
    desc: "Receive your pre-approval letter and proof of funds, ready to use immediately.",
  },
  {
    step: "03",
    title: "Deal Approval",
    desc: "Submit your deal details and receive a fast decision based on property value.",
  },
  {
    step: "04",
    title: "Close & Execute",
    desc: "Close quickly and launch your renovation — draw reimbursements within 24 hours.",
  },
];

const PROPERTY_TYPES = [
  { label: "Fix & Flip Properties", sub: "Single-family and multi-unit acquisitions" },
  { label: "Multifamily Investments", sub: "2–4 unit and larger residential properties" },
  { label: "Value-Add Opportunities", sub: "Distressed assets with upside potential" },
  { label: "Bridge Financing", sub: "Short-term holds and transitional assets" },
];

const FAQS = [
  {
    q: "How fast can I close?",
    a: "We can close in as little as 48 hours from receipt of a complete file. Our streamlined process eliminates the delays of traditional lending so you can move at the speed of opportunity.",
  },
  {
    q: "Do you require an appraisal?",
    a: "No. We do not require a traditional appraisal. Our underwriting is deal-based, which saves time and eliminates one of the biggest bottlenecks in real estate financing.",
  },
  {
    q: "What are the credit requirements?",
    a: "We typically look for a minimum credit score around 680, but requirements are flexible based on the strength of the deal. No recent major credit events such as bankruptcy or foreclosure.",
  },
  {
    q: "How much do I need to put down?",
    a: "We fund up to 90% of the purchase price and 100% of renovation costs. The remaining 10% comes from you — no sourcing of liquidity required.",
  },
  {
    q: "What types of properties qualify?",
    a: "We finance fix and flip properties, multifamily investments, value-add projects, and bridge financing for short-term holds.",
  },
  {
    q: "Do I need prior real estate investing experience?",
    a: "No. Real estate investing experience is not required. Whether you're on your first flip or your fiftieth, our program is designed for investors at every level.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">

      {/* ── NAVBAR ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0D1F3C]/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/20">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="US Capital Network Logo"
              width={52}
              height={52}
              className="object-contain"
            />
            <div className="leading-tight">
              <div className="text-white font-black text-lg tracking-tight">US CAPITAL</div>
              <div className="text-[#C8102E] text-[11px] font-bold uppercase tracking-[0.25em]">NETWORK</div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm font-medium text-white/70 hover:text-white transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="bg-[#C8102E] hover:bg-[#a50d26] text-white text-sm font-bold px-5 py-2.5 rounded-lg transition-colors shadow-md shadow-[#C8102E]/30"
          >
            Get Pre-Approved
          </a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative pt-24 pb-16 px-6 overflow-hidden min-h-screen flex items-center">
        {/* Background image */}
        <Image
          src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1800&q=85"
          alt="Beautiful renovated house"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Dark navy overlay — heavier on left, lighter on right so form pops */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D1F3C]/97 via-[#0D1F3C]/90 to-[#0D1F3C]/75" />
        {/* Red accent line at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C8102E] to-transparent" />
        {/* Dot pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }}
        />

        <div className="relative w-full max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

          {/* ── LEFT: Hero copy ── */}
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/80 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8102E] animate-pulse" />
              Real Estate Investment Financing
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.05] mb-6">
              Fix & Flip Loans<br />
              for{" "}
              <span className="text-[#C8102E]">Real Estate</span>{" "}
              Investors
            </h1>

            <p className="text-base sm:text-lg text-white/70 mb-8 leading-relaxed">
              Finance your next deal with speed and confidence. Fund up to{" "}
              <span className="text-white font-semibold"><CountUp end={90} suffix="%" /> of purchase</span> and{" "}
              <span className="text-white font-semibold"><CountUp end={100} suffix="%" /> of renovation</span>.
              Close in as little as{" "}
              <span className="text-[#C8102E] font-bold"><CountUp end={48} suffix=" hours" /></span> from a full file.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {[
                { end: 90, suffix: "%", label: "Purchase Financed" },
                { end: 100, suffix: "%", label: "Rehab Covered" },
                { end: 48, suffix: "hrs", label: "Time to Close" },
                { end: 75, suffix: "%", label: "Max ARV" },
              ].map(({ end, suffix, label }) => (
                <div key={label} className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                  <div className="text-2xl font-black text-white">
                    <CountUp end={end} suffix={suffix} />
                  </div>
                  <div className="text-[10px] text-white/40 mt-1 uppercase tracking-widest leading-tight">{label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#benefits"
                className="inline-flex items-center justify-center gap-2 bg-[#C8102E] hover:bg-[#a50d26] text-white font-bold text-sm px-8 py-3.5 rounded-xl shadow-xl shadow-[#C8102E]/40 transition-all hover:scale-105"
              >
                Learn More
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#program"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-sm px-8 py-3.5 rounded-xl transition-all"
              >
                View Program Details
              </a>
            </div>
          </div>

          {/* ── RIGHT: Inline form ── */}
          <div id="apply" className="bg-white rounded-3xl p-7 shadow-2xl shadow-black/50">
            <h3 className="text-[#0D1F3C] font-black text-lg mb-0.5">Complete this form to get your</h3>
            <p className="text-[#C8102E] font-bold text-base mb-5">custom loan quote</p>

            <form className="space-y-4">
              <div className="border-b border-gray-100 pb-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Contact Info</p>
              </div>

              {/* Name */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    First Name <span className="text-[#C8102E]">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="John"
                    required
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Last Name <span className="text-[#C8102E]">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Smith"
                    required
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-colors"
                  />
                </div>
              </div>

              {/* Email + Phone */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Email <span className="text-[#C8102E]">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="john@email.com"
                    required
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Phone <span className="text-[#C8102E]">*</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="(555) 000-0000"
                    required
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-colors"
                  />
                </div>
              </div>

              {/* Loan Product */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Which Loan Product are you Inquiring about? <span className="text-[#C8102E]">*</span>
                </label>
                <div className="relative">
                  <select
                    required
                    defaultValue=""
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-900 appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-colors cursor-pointer"
                  >
                    <option value="" disabled>Please select...</option>
                    <option value="fix-flip">Fix &amp; Flip Loan</option>
                    <option value="rental">Rental Loan</option>
                    <option value="bridge">Bridge Loan</option>
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                  </span>
                </div>
              </div>

              {/* How did you hear */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  How did you hear about us?
                </label>
                <div className="relative">
                  <select
                    defaultValue=""
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-900 appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-colors cursor-pointer"
                  >
                    <option value="" disabled>Please select...</option>
                    <option value="google">Google / Search Engine</option>
                    <option value="social">Social Media</option>
                    <option value="referral">Referral from a Friend</option>
                    <option value="realtor">Realtor / Agent</option>
                    <option value="podcast">Podcast / YouTube</option>
                    <option value="event">Event / Conference</option>
                    <option value="other">Other</option>
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                  </span>
                </div>
              </div>

              {/* SMS Consent */}
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-3.5">
                <p className="text-[10px] text-gray-500 leading-relaxed mb-2.5">
                  <span className="font-bold text-gray-700 block mb-1">Loan Communications</span>
                  By submitting this form, you agree to receive text messages and calls from US Capital Network related to your loan application and borrower account. Message &amp; data rates may apply. Reply <strong>HELP</strong> for help and <strong>STOP</strong> to cancel. View{" "}
                  <a href="#" className="text-[#C8102E] underline">Terms of Service</a> and{" "}
                  <a href="#" className="text-[#C8102E] underline">Privacy Policy</a>.
                </p>
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input type="checkbox" required className="w-4 h-4 rounded border-gray-300 accent-[#C8102E] cursor-pointer flex-shrink-0" />
                  <span className="text-xs font-semibold text-gray-700">I agree</span>
                </label>
              </div>

              {/* reCAPTCHA */}
              <div className="border border-gray-200 rounded-xl p-3 flex items-center gap-4 bg-gray-50">
                <input type="checkbox" className="w-5 h-5 rounded border-gray-300 accent-[#C8102E] cursor-pointer flex-shrink-0" />
                <span className="text-sm text-gray-600 font-medium flex-1">I&apos;m not a robot</span>
                <div className="flex flex-col items-center">
                  <svg viewBox="0 0 64 64" className="w-9 h-9">
                    <circle cx="32" cy="32" r="30" fill="#4A90D9" opacity="0.15"/>
                    <path d="M32 10 C20 10 11 19 11 31 C11 43 20 52 32 52 C44 52 53 43 53 31" stroke="#4A90D9" strokeWidth="4" fill="none" strokeLinecap="round"/>
                    <path d="M44 10 L53 19 L44 28" stroke="#4A90D9" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span className="text-[9px] text-gray-400 font-medium">reCAPTCHA</span>
                  <span className="text-[8px] text-gray-400">Privacy · Terms</span>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-[#C8102E] hover:bg-[#a50d26] text-white font-black text-sm py-3.5 rounded-xl shadow-lg shadow-[#C8102E]/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Get My Custom Loan Quote →
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* ── RED DIVIDER ── */}
      <div className="h-2 bg-gradient-to-r from-[#0D1F3C] via-[#C8102E] to-[#0D1F3C]" />

      {/* ── BENEFITS ── */}
      <section id="benefits" className="py-24 px-6 bg-[#f4f6fa]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#C8102E] font-bold uppercase tracking-widest text-sm mb-3">Why Investors Choose Us</p>
            <h2 className="text-4xl font-black text-[#0D1F3C]">Key Benefits</h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
              Everything you need to move fast, stay liquid, and maximize returns on your investment.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map(({ img, imgAlt, title, desc }) => (
              <div
                key={title}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:border-[#C8102E]/30 hover:shadow-xl hover:shadow-[#C8102E]/5 transition-all duration-300 group"
              >
                {/* Card image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={img}
                    alt={imgAlt}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Navy overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1F3C]/60 via-transparent to-transparent" />
                  {/* Red accent bar */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#C8102E] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </div>

                {/* Card body */}
                <div className="p-7">
                  <h3 className="font-black text-[#0D1F3C] text-lg mb-2 group-hover:text-[#C8102E] transition-colors">
                    {title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROGRAM OVERVIEW ── */}
      <section id="program" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-[#C8102E] font-bold uppercase tracking-widest text-sm mb-3">Program Overview</p>
            <h2 className="text-4xl font-black text-[#0D1F3C] mb-6 leading-tight">
              Capital Built for Real Estate Investors
            </h2>
            <p className="text-gray-600 leading-relaxed mb-5">
              Our fix and flip loan program is designed for real estate investors who need fast, reliable capital to acquire and renovate properties. Whether you&apos;re flipping a single-family home or working on a larger investment project, our streamlined process helps you move quickly and stay competitive.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Fix and flip loans provide short-term financing that covers both the purchase of a property and the cost of renovations. Instead of tying up your own cash, leverage our capital to complete more deals and scale your portfolio faster.
            </p>

            <div className="border border-[#0D1F3C]/10 rounded-2xl overflow-hidden">
              <div className="bg-[#0D1F3C] px-6 py-4">
                <p className="text-white font-bold text-sm uppercase tracking-wider">Borrower Requirements</p>
              </div>
              <div className="p-6 space-y-4">
                {[
                  "Minimum credit score ~680 (flexible based on deal strength)",
                  "No sourcing of liquidity required",
                  "Real estate investing experience NOT required",
                  "No recent major credit events (bankruptcy, foreclosure, etc.)",
                ].map((req) => (
                  <div key={req} className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-[#C8102E] flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    {req}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {/* Property image */}
            <div className="relative h-56 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1448630360428-65456885c650?w=900&q=80"
                alt="Real estate investment property"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1F3C]/80 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <p className="text-white font-black text-xl">What You Can Finance</p>
                <p className="text-white/60 text-sm mt-1">From single-family flips to multifamily value-add deals</p>
              </div>
            </div>

            <div className="bg-[#0D1F3C] rounded-2xl p-6 text-white">
              <div className="space-y-3">
                {PROPERTY_TYPES.map(({ label, sub }) => (
                  <div key={label} className="flex items-start gap-4 bg-white/5 rounded-xl p-4">
                    <span className="mt-0.5 w-8 h-8 rounded-lg bg-[#C8102E]/20 border border-[#C8102E]/30 flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-[#C8102E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                    </span>
                    <div>
                      <p className="font-semibold text-white text-sm">{label}</p>
                      <p className="text-white/40 text-xs mt-0.5">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-2 border-[#C8102E]/20 rounded-2xl p-6">
              <p className="text-[#C8102E] font-bold uppercase tracking-widest text-xs mb-4">Why Investors Choose Us</p>
              <ul className="space-y-3">
                {[
                  "Built by real estate investors, for real estate investors",
                  "Fast approvals and closings — often within 48 hours",
                  "Flexible underwriting based on the strength of the deal",
                  "Reliable capital access for repeat borrowers",
                ].map((reason) => (
                  <li key={reason} className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="mt-1 flex-shrink-0 w-4 h-4 text-[#C8102E]">
                      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                    {reason}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section id="process" className="py-24 px-6 bg-[#0D1F3C]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#C8102E] font-bold uppercase tracking-widest text-sm mb-3">How It Works</p>
            <h2 className="text-4xl font-black text-white">Simple 4-Step Process</h2>
            <p className="text-white/50 mt-4 max-w-xl mx-auto">
              No tax returns, income verification, or lengthy bank processes required.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map(({ step, title, desc }, i) => (
              <div key={step} className="relative">
                {i < STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-px bg-gradient-to-r from-[#C8102E]/50 to-transparent z-0" />
                )}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-[#C8102E]/50 hover:bg-white/8 transition-all">
                  <div className="text-5xl font-black text-[#C8102E]/25 mb-4 leading-none">{step}</div>
                  <h3 className="font-bold text-white text-lg mb-3">{title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="py-24 px-6 bg-[#f4f6fa]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#C8102E] font-bold uppercase tracking-widest text-sm mb-3">Got Questions?</p>
            <h2 className="text-4xl font-black text-[#0D1F3C]">Frequently Asked Questions</h2>
            <p className="text-gray-500 mt-4">Everything you need to know before you apply.</p>
          </div>
          <div className="space-y-3">
            {FAQS.map(({ q, a }) => (
              <details
                key={q}
                className="group bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm"
              >
                <summary className="flex items-center justify-between gap-4 p-6 cursor-pointer list-none font-semibold text-[#0D1F3C] hover:text-[#C8102E] transition-colors">
                  {q}
                  <span className="flex-shrink-0 w-7 h-7 rounded-full border-2 border-current flex items-center justify-center text-lg leading-none group-open:rotate-45 transition-transform font-light">
                    +
                  </span>
                </summary>
                <div className="px-6 pb-6 pt-2 text-gray-600 text-sm leading-relaxed border-t border-gray-100">
                  {a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section id="contact" className="relative py-20 px-6 overflow-hidden bg-[#0D1F3C]">
        <div className="absolute top-0 left-0 right-0 h-1 bg-[#C8102E]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "36px 36px" }}
        />
        <div className="relative max-w-4xl mx-auto text-center">
          <Image src="/logo.png" alt="US Capital Network" width={64} height={64} className="object-contain mx-auto mb-6 opacity-90" />
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">Still have questions?</h2>
          <p className="text-white/50 mb-8 max-w-lg mx-auto">
            Scroll back to the top to submit your loan quote request, or reach out to us directly.
          </p>
          <a
            href="#apply"
            className="inline-flex items-center gap-2 bg-[#C8102E] hover:bg-[#a50d26] text-white font-bold px-10 py-4 rounded-xl shadow-xl shadow-[#C8102E]/30 transition-all hover:scale-105"
          >
            Get My Custom Loan Quote
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </a>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6 text-white/50 text-sm">
            <a href="https://maps.google.com/?q=401+W.+Lantana+Rd,+Lantana+FL+33462" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
              <svg className="w-4 h-4 text-[#C8102E] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              401 W. Lantana Rd, Lantana FL, 33462
            </a>
            <a href="tel:+15616198697" className="flex items-center gap-2 hover:text-white transition-colors">
              <svg className="w-4 h-4 text-[#C8102E] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +1 (561) 619-8697
            </a>
            <a href="mailto:ekaye@uscapnet.com" className="flex items-center gap-2 hover:text-white transition-colors">
              <svg className="w-4 h-4 text-[#C8102E] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              ekaye@uscapnet.com
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-black py-10 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-sm">
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="US Capital Network Logo" width={40} height={40} className="object-contain opacity-90" />
            <div>
              <div className="text-white font-black text-base tracking-tight">
                US CAPITAL <span className="text-[#C8102E]">NETWORK</span>
              </div>
              <div className="text-gray-600 text-xs">Real Estate Investment Financing</div>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 text-xs text-gray-600 text-center">
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="https://maps.google.com/?q=401+W.+Lantana+Rd,+Lantana+FL+33462" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">401 W. Lantana Rd, Lantana FL, 33462</a>
              <span className="hidden sm:inline text-gray-800">·</span>
              <a href="tel:+15616198697" className="hover:text-white transition-colors">+1 (561) 619-8697</a>
              <span className="hidden sm:inline text-gray-800">·</span>
              <a href="mailto:ekaye@uscapnet.com" className="hover:text-white transition-colors">ekaye@uscapnet.com</a>
            </div>
            <p className="text-gray-700">
              © {new Date().getFullYear()} US Capital Network. All rights reserved.<br />
              This is not an offer to lend. All loans subject to credit approval and property eligibility.
            </p>
          </div>
          <div className="flex gap-6">
            {NAV_LINKS.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-gray-600 hover:text-white text-xs transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </footer>

    </div>
  );
}
