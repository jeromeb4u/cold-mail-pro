"use client";

import { useState } from "react";
import {
  Zap,
  Linkedin,
  Sparkles,
  Split,
  Send,
  Mail,
  Shield,
  ChevronRight,
  Check,
  ArrowRight,
  Users,
  BarChart3,
  Clock,
  Star,
  Twitter,
  LinkedinIcon,
  Github,
  Menu,
  X,
} from "lucide-react";

// ─── NavBar ─────────────────────────────────────────────────────────────────

function NavBar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-[#2a2a2a] bg-[#0f0f0f]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f97316]">
            <Mail className="h-4 w-4 text-white" />
          </div>
          <span className="text-lg font-bold text-[#fafafa]">
            Cold<span className="text-[#f97316]">Mail</span>Pro
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-8 md:flex">
          <a href="#features" className="text-sm text-[#a3a3a3] hover:text-[#fafafa] transition-colors">
            Features
          </a>
          <a href="#how-it-works" className="text-sm text-[#a3a3a3] hover:text-[#fafafa] transition-colors">
            How It Works
          </a>
          <a href="#pricing" className="text-sm text-[#a3a3a3] hover:text-[#fafafa] transition-colors">
            Pricing
          </a>
          <a href="#testimonials" className="text-sm text-[#a3a3a3] hover:text-[#fafafa] transition-colors">
            Testimonials
          </a>
        </div>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <button className="rounded-lg border border-white/20 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white/40">
            Login
          </button>
          <button className="rounded-lg bg-[#f97316] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#ea580c]">
            Try Free
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-[#a3a3a3]"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-[#2a2a2a] bg-[#0f0f0f] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            <a href="#features" className="text-sm text-[#a3a3a3]" onClick={() => setMobileOpen(false)}>
              Features
            </a>
            <a href="#how-it-works" className="text-sm text-[#a3a3a3]" onClick={() => setMobileOpen(false)}>
              How It Works
            </a>
            <a href="#pricing" className="text-sm text-[#a3a3a3]" onClick={() => setMobileOpen(false)}>
              Pricing
            </a>
            <a href="#testimonials" className="text-sm text-[#a3a3a3]" onClick={() => setMobileOpen(false)}>
              Testimonials
            </a>
            <div className="flex gap-3 pt-2">
              <button className="flex-1 rounded-lg border border-white/20 px-4 py-2 text-sm font-medium text-white">
                Login
              </button>
              <button className="flex-1 rounded-lg bg-[#f97316] px-4 py-2 text-sm font-semibold text-white">
                Try Free
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

// ─── Hero ───────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="border-b border-[#2a2a2a] px-4 py-24">
      <div className="mx-auto max-w-6xl text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#2a2a2a] bg-[#1a1a1a] px-3 py-1">
          <Zap className="h-3 w-3 fill-[#f97316] text-[#f97316]" />
          <span className="text-xs text-[#a3a3a3]">AI-powered email generation</span>
        </div>
        <h1 className="mx-auto mb-6 max-w-4xl text-5xl font-extrabold tracking-tight text-[#fafafa] md:text-6xl">
          Cold emails that{" "}
          <span className="text-[#f97316]">actually get replies.</span>
        </h1>
        <p className="mx-auto mb-10 max-w-2xl text-lg text-[#a3a3a3]">
          Enter a prospect&apos;s name, company, and goal. Get back a personalized cold
          email sequence with 3 subject line options — ready to send in seconds.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <button className="flex items-center gap-2 rounded-xl bg-[#f97316] px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-[#ea580c]">
            Generate Your First Email
            <ArrowRight className="h-4 w-4" />
          </button>
          <button className="flex items-center gap-2 rounded-xl border border-[#2a2a2a] px-8 py-4 text-base font-medium text-[#a3a3a3] transition-colors hover:border-[#f97316] hover:text-[#fafafa]">
            Watch Demo
          </button>
        </div>
        <p className="mt-4 text-sm text-[#a3a3a3]">
          No credit card required. Free trial for 14 days.
        </p>
      </div>
    </section>
  );
}

// ─── Email Preview ──────────────────────────────────────────────────────────

function EmailPreview() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [goal, setGoal] = useState("");
  const [generated, setGenerated] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleGenerate = () => {
    if (!name || !company || !goal) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setGenerated(true);
    }, 1800);
  };

  return (
    <section className="border-b border-[#2a2a2a] px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-[#fafafa] md:text-4xl">
            See it in action
          </h2>
          <p className="text-[#a3a3a3]">
            Fill in the fields below — we&apos;ll generate a full email sequence mock.
          </p>
        </div>

        <div className="mx-auto max-w-5xl">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Input Panel */}
            <div className="rounded-2xl border border-[#2a2a2a] bg-[#1a1a1a] p-6">
              <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-[#a3a3a3]">
                Prospect Details
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="mb-1 block text-sm text-[#a3a3a3]">Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Sarah Chen"
                    className="w-full rounded-lg border border-[#2a2a2a] bg-[#0f0f0f] px-4 py-3 text-sm text-[#fafafa] placeholder-[#a3a3a3] focus:border-[#f97316] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm text-[#a3a3a3]">Company</label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Corp"
                    className="w-full rounded-lg border border-[#2a2a2a] bg-[#0f0f0f] px-4 py-3 text-sm text-[#fafafa] placeholder-[#a3a3a3] focus:border-[#f97316] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm text-[#a3a3a3]">Your Goal</label>
                  <input
                    type="text"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    placeholder="Book a 30-min sales call"
                    className="w-full rounded-lg border border-[#2a2a2a] bg-[#0f0f0f] px-4 py-3 text-sm text-[#fafafa] placeholder-[#a3a3a3] focus:border-[#f97316] focus:outline-none"
                  />
                </div>
                <button
                  onClick={handleGenerate}
                  disabled={!name || !company || !goal || loading}
                  className="w-full rounded-lg bg-[#f97316] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#ea580c] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? "Generating..." : "Generate Email Sequence"}
                </button>
              </div>
            </div>

            {/* Output Panel */}
            <div className="rounded-2xl border border-[#2a2a2a] bg-[#1a1a1a] p-6">
              <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-[#a3a3a3]">
                Generated Email
              </h3>
              {!generated ? (
                <div className="flex h-full items-center justify-center">
                  <p className="text-sm text-[#a3a3a3]">
                    Fill in the details and click generate
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Subject Lines */}
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#a3a3a3]">
                      Subject Lines
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {[
                        `Quick question about Acme Corp's growth`,
                        `${name ? name.split(" ")[0] : "Sarah"}, quick idea for Acme`,
                        `Saw Acme Corp — one thing that could 3x your outreach`,
                      ].map((sub, i) => (
                        <span
                          key={i}
                          className="rounded-full border border-[#f97316]/30 bg-[#f97316]/10 px-3 py-1 text-xs text-[#f97316]"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Email Body */}
                  <div className="rounded-lg border border-[#2a2a2a] bg-[#0f0f0f] p-4">
                    <p className="text-sm leading-relaxed text-[#fafafa]">
                      Hi {name || "Sarah"},{"\n\n"}I noticed {company || "Acme Corp"} is
                      scaling outreach — most teams at your stage struggle to get
                      replies on cold emails. Most send generic templates and
                      wonder why no one responds. I help freelancers and agencies
                      like yours generate personalized sequences that actually
                      land in the inbox and spark curiosity. Would a quick 30-min
                      call to show you how it works be worth 30 minutes?
                      {"\n\n"}Best,{"\n"}You
                    </p>
                  </div>

                  {/* CTA */}
                  <div className="flex gap-3">
                    <button className="flex items-center gap-2 rounded-lg bg-[#f97316] px-4 py-2 text-sm font-semibold text-white">
                      <Send className="h-3 w-3" />
                      Send Now
                    </button>
                    <button className="flex items-center gap-2 rounded-lg border border-[#2a2a2a] px-4 py-2 text-sm font-medium text-[#a3a3a3]">
                      <ChevronRight className="h-3 w-3" />
                      Edit
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Features Grid ───────────────────────────────────────────────────────────

const features = [
  {
    icon: Linkedin,
    title: "LinkedIn Context Scraping",
    desc: "We pull publicly available context from LinkedIn profiles and company pages to personalize every email.",
  },
  {
    icon: Sparkles,
    title: "AI Personalization",
    desc: "Each email is written in your brand voice — not generic GPT slop. Tone, length, and style are adjustable.",
  },
  {
    icon: Split,
    title: "Subject Line A/B Generator",
    desc: "Get 3 distinct subject line options per prospect: direct, curiosity-driven, and social proof angle.",
  },
  {
    icon: Mail,
    title: "Follow-up Sequence",
    desc: "Growth and Agency plans include 3-email follow-up sequences auto-triggered if no reply in 5 days.",
  },
  {
    icon: Send,
    title: "Send via Gmail/Outlook",
    desc: "One-click integration with Gmail and Outlook. No SMTP setup. Just connect and start sending.",
  },
  {
    icon: Shield,
    title: "Unsubscribe Detection",
    desc: "Auto-detects unsubscribe headers and blocks emails to contacts who opted out. Stay compliant, stay safe.",
  },
];

function Features() {
  return (
    <section id="features" className="border-b border-[#2a2a2a] px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-[#fafafa] md:text-4xl">
            Everything you need to land clients
          </h2>
          <p className="text-[#a3a3a3]">
            From prospect research to final send — all in one platform.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6 transition-colors hover:border-[#f97316]/30"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#f97316]/10">
                <f.icon className="h-5 w-5 text-[#f97316]" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-[#fafafa]">{f.title}</h3>
              <p className="text-sm text-[#a3a3a3] leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── How It Works ───────────────────────────────────────────────────────────

const steps = [
  {
    num: "01",
    title: "Add Prospect",
    desc: "Enter the prospect's name, company, and your goal — like booking a call or pitching a project.",
  },
  {
    num: "02",
    title: "AI Personalizes",
    desc: "Our AI scrapes LinkedIn, reads the company context, and writes a personalized email in your voice.",
  },
  {
    num: "03",
    title: "Review & Edit",
    desc: "Pick a subject line, tweak the body if needed, then send or schedule it with one click.",
  },
  {
    num: "04",
    title: "Send & Follow Up",
    desc: "Send via Gmail or Outlook. If no reply in 5 days, your follow-up sequence fires automatically.",
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b border-[#2a2a2a] px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-[#fafafa] md:text-4xl">
            Four steps to your first reply
          </h2>
          <p className="text-[#a3a3a3]">
            No setup, no integrations, no fluff. Just results.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-4">
          {steps.map((s) => (
            <div key={s.num} className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#2a2a2a] bg-[#1a1a1a]">
                <span className="text-2xl font-extrabold text-[#f97316]">
                  {s.num}
                </span>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-[#fafafa]">{s.title}</h3>
              <p className="text-sm text-[#a3a3a3] leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Stats Bar ─────────────────────────────────────────────────────────────

const stats = [
  { value: "2.4M+", label: "Emails Sent" },
  { value: "38%", label: "Avg Reply Rate" },
  { value: "18K+", label: "Active Users" },
];

function StatsBar() {
  return (
    <section className="border-b border-[#2a2a2a] px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="mb-2 text-4xl font-extrabold text-[#f97316] md:text-5xl">
                {s.value}
              </div>
              <div className="text-sm text-[#a3a3a3] uppercase tracking-wider">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ───────────────────────────────────────────────────────────

const testimonials = [
  {
    name: "Alex Rivera",
    role: "Freelance Dev, 6-figure solo",
    quote:
      "I was spending 3 hours writing one cold email. Now I generate 20 personalized emails in 10 minutes. Game changer for my outreach.",
    stars: 5,
  },
  {
    name: "Mia Thompson",
    role: "Agency Owner, Bloom Digital",
    quote:
      "Our client onboarding rate went from 8% to 31% in two months. The follow-up sequences alone are worth the subscription.",
    stars: 5,
  },
  {
    name: "James Park",
    role: "Product Consultant",
    quote:
      "I pitch 5-6 clients a week. ColdMailPro handles the tedious part so I can focus on closing deals. Best tool I&apos;ve added to my stack.",
    stars: 5,
  },
];

function Testimonials() {
  return (
    <section id="testimonials" className="border-b border-[#2a2a2a] px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-[#fafafa] md:text-4xl">
            Trusted by freelancers who close
          </h2>
          <p className="text-[#a3a3a3]">
            Real results from real users who stopped guessing and started closing.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6"
            >
              <div className="mb-4 flex gap-1">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-[#f97316] text-[#f97316]"
                  />
                ))}
              </div>
              <p className="mb-6 text-sm leading-relaxed text-[#fafafa]">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f97316]/20 text-sm font-bold text-[#f97316]">
                  {t.name[0]}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#fafafa]">
                    {t.name}
                  </div>
                  <div className="text-xs text-[#a3a3a3]">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ───────────────────────────────────────────────────────────────

const pricingPlans = [
  {
    name: "Starter",
    price: "29",
    period: "/mo",
    desc: "For freelancers just getting started with cold outreach.",
    features: [
      "100 emails/month",
      "3 subject line variants",
      "Basic AI personalization",
      "Gmail/Outlook integration",
      "Unsubscribe detection",
      "Email support",
    ],
    cta: "Start Free Trial",
    highlighted: false,
  },
  {
    name: "Growth",
    price: "79",
    period: "/mo",
    desc: "For agencies serious about scaling client acquisition.",
    features: [
      "500 emails/month",
      "3 subject line variants",
      "Advanced AI personalization",
      "Gmail/Outlook integration",
      "Unsubscribe detection",
      "Follow-up sequences (3 emails)",
      "LinkedIn context scraping",
      "Priority support",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Agency",
    price: "199",
    period: "/mo",
    desc: "For agencies managing multiple clients and high volume.",
    features: [
      "Unlimited emails",
      "3 subject line variants",
      "Advanced AI personalization",
      "Gmail/Outlook integration",
      "Unsubscribe detection",
      "Follow-up sequences (3 emails)",
      "LinkedIn context scraping",
      "Team access (5 seats)",
      "Custom domain",
      "Dedicated account manager",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

function Pricing() {
  return (
    <section id="pricing" className="border-b border-[#2a2a2a] px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-[#fafafa] md:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="text-[#a3a3a3]">
            No hidden fees. No per-seat surprises. Just results.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border p-6 ${
                plan.highlighted
                  ? "border-[#f97316] bg-[#1a1a1a]"
                  : "border-[#2a2a2a] bg-[#1a1a1a]"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#f97316] px-3 py-1 text-xs font-semibold text-white">
                  Most Popular
                </div>
              )}
              <div className="mb-1 text-lg font-semibold text-[#fafafa]">
                {plan.name}
              </div>
              <div className="mb-4 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-[#f97316]">
                  ${plan.price}
                </span>
                <span className="text-sm text-[#a3a3a3]">{plan.period}</span>
              </div>
              <p className="mb-6 text-sm text-[#a3a3a3]">{plan.desc}</p>
              <ul className="mb-6 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-[#fafafa]">
                    <Check className="h-4 w-4 flex-shrink-0 text-[#22c55e]" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full rounded-lg py-3 text-sm font-semibold transition-colors ${
                  plan.highlighted
                    ? "bg-[#f97316] text-white hover:bg-[#ea580c]"
                    : "border border-[#2a2a2a] text-[#fafafa] hover:border-[#f97316]"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA Banner ─────────────────────────────────────────────────────────────

function CTABanner() {
  return (
    <section className="border-b border-[#2a2a2a] px-4 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="mb-4 text-3xl font-bold text-[#fafafa] md:text-4xl">
          Stop sending emails that go nowhere.
        </h2>
        <p className="mb-10 text-[#a3a3a3]">
          Join 18,000+ freelancers and agencies who are landing more replies,
          more clients, and more revenue — with ColdMailPro.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <button className="flex items-center gap-2 rounded-xl bg-[#f97316] px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-[#ea580c]">
            Start Free — No Credit Card
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ─────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f97316]">
                <Mail className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-[#fafafa]">
                Cold<span className="text-[#f97316]">Mail</span>Pro
              </span>
            </div>
            <p className="text-sm text-[#a3a3a3]">
              AI-powered cold email for freelancers and agencies who mean
              business.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-[#fafafa]">Product</h4>
            <ul className="space-y-2 text-sm text-[#a3a3a3]">
              <li><a href="#features" className="hover:text-[#fafafa]">Features</a></li>
              <li><a href="#pricing" className="hover:text-[#fafafa]">Pricing</a></li>
              <li><a href="#" className="hover:text-[#fafafa]">Integrations</a></li>
              <li><a href="#" className="hover:text-[#fafafa]">Changelog</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-[#fafafa]">Company</h4>
            <ul className="space-y-2 text-sm text-[#a3a3a3]">
              <li><a href="#" className="hover:text-[#fafafa]">About</a></li>
              <li><a href="#" className="hover:text-[#fafafa]">Blog</a></li>
              <li><a href="#" className="hover:text-[#fafafa]">Careers</a></li>
              <li><a href="#" className="hover:text-[#fafafa]">Contact</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-[#fafafa]">Legal</h4>
            <ul className="space-y-2 text-sm text-[#a3a3a3]">
              <li><a href="#" className="hover:text-[#fafafa]">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#fafafa]">Terms of Service</a></li>
              <li><a href="#" className="hover:text-[#fafafa]">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#2a2a2a] pt-8 md:flex-row">
          <p className="text-xs text-[#a3a3a3]">
            © 2026 ColdMailPro. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-[#a3a3a3] hover:text-[#fafafa]">
              <Twitter className="h-4 w-4" />
            </a>
            <a href="#" className="text-[#a3a3a3] hover:text-[#fafafa]">
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a href="#" className="text-[#a3a3a3] hover:text-[#fafafa]">
              <Github className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ───────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main>
      <NavBar />
      <Hero />
      <EmailPreview />
      <Features />
      <HowItWorks />
      <StatsBar />
      <Testimonials />
      <Pricing />
      <CTABanner />
      <Footer />
    </main>
  );
}