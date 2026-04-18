"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Brain,
  Boxes,
  Gauge,
  Layers,
  Mail,
  Moon,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sun,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const AmbientCanvas = dynamic(() => import("@/components/home/ambient-canvas").then((m) => m.AmbientCanvas), { ssr: false });

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const fn = () => setReduced(mq.matches);
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);
  return reduced;
}

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const } },
};

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
};

function SectionTitle({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="bg-gradient-to-r from-shine-blue via-shine-purple to-shine-red bg-clip-text text-[11px] font-bold uppercase tracking-[0.22em] text-transparent dark:from-blue-400 dark:via-violet-300 dark:to-rose-400">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-balance text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-3xl">{title}</h2>
      <p className="mt-3 text-pretty text-base leading-relaxed text-neutral-800 dark:text-white/95 sm:text-lg">{subtitle}</p>
    </div>
  );
}

export function HomePage() {
  const { data: session } = useSession();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = resolvedTheme === "dark";
  const workspaceHref = session ? "/dashboard" : "/sign-in";
  const workspaceLabel = session ? "Open workspace" : "Log in";

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground transition-colors duration-500 ease-out-soft">
      <AmbientCanvas isDark={isDark} reducedMotion={reducedMotion} />

      <div
        className="pointer-events-none fixed inset-0 z-[1] bg-gradient-to-b from-background/25 via-transparent to-background/40 dark:from-background/35 dark:via-transparent dark:to-background/50"
        aria-hidden
      />
      <div
        className="pointer-events-none fixed inset-0 z-[2] opacity-[0.55] dark:opacity-[0.4]"
        style={{
          backgroundImage: `radial-gradient(900px 520px at 12% -6%, rgba(226, 86, 26, ${isDark ? 0.22 : 0.18}), transparent 55%)`,
        }}
        aria-hidden
      />

      <div className="relative z-20">
        {/* Nav */}
        <header className="sticky top-0 z-30 border-b-2 border-neutral-200 bg-background/95 backdrop-blur-md dark:border-neutral-600 dark:bg-background/95">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <Link href="/" className="flex shrink-0 items-center outline-none ring-brand/0 focus-visible:ring-2 focus-visible:ring-brand/40">
              <Image
                src="/logo.png"
                alt="Bungee Supply Chain"
                width={200}
                height={52}
                className="h-9 w-auto max-w-[min(100%,200px)] object-contain object-left sm:h-10"
                priority
              />
            </Link>
            <nav className="flex flex-wrap items-center gap-2 sm:justify-end sm:gap-3" aria-label="Primary">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-10 w-10 rounded-full border border-neutral-200/80 bg-white/60 text-neutral-700 shadow-sm backdrop-blur-md dark:border-neutral-700/80 dark:bg-neutral-900/50 dark:text-white/95 dark:hover:bg-neutral-800/80"
                aria-label={isDark ? "Light mode" : "Dark mode"}
                onClick={() => setTheme(isDark ? "light" : "dark")}
              >
                {!mounted ? (
                  <span className="h-5 w-5 rounded-full bg-neutral-300/80 dark:bg-neutral-600/80" />
                ) : isDark ? (
                  <Sun className="h-5 w-5" />
                ) : (
                  <Moon className="h-5 w-5" />
                )}
              </Button>
              <Button asChild variant="ghost" className="rounded-full text-neutral-800 dark:text-white/95">
                <Link href="/sign-in">Login</Link>
              </Button>
              <Button asChild variant="secondary" className="rounded-full dark:border-neutral-600 dark:bg-neutral-900/70 dark:text-white">
                <a href="mailto:sales@bungeesupplychain.com?subject=Bungee%20TMS%20%E2%80%94%20intro">Talk to sales</a>
              </Button>
              <Button asChild className="rounded-full shadow-soft">
                <Link href={workspaceHref} className="inline-flex items-center gap-2">
                  {workspaceLabel}
                  <ArrowRight className="h-4 w-4 shrink-0 opacity-80" />
                </Link>
              </Button>
            </nav>
          </div>
        </header>

        <main>
          {/* Hero */}
          <section className="mx-auto max-w-3xl px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:max-w-4xl">
            <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-6">
              <motion.p
                variants={fadeUp}
                className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-700 dark:border-brand/35 dark:bg-brand/15 dark:text-brand-100"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden />
                Transportation platform
              </motion.p>
              <motion.h1
                variants={fadeUp}
                className="text-balance text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
              >
                The operating layer for freight that cannot afford surprises.
              </motion.h1>
              <motion.p variants={fadeUp} className="max-w-2xl text-pretty text-base leading-relaxed text-neutral-600 dark:text-white/90 sm:text-lg">
                Bungee unifies dispatch, revenue, and compliance in one composable workspace — so operators see the full picture, finance stays aligned,
                and leadership trusts the numbers.
              </motion.p>
              <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
                <Button asChild size="lg" className="rounded-full px-7 shadow-lift">
                  <Link href={workspaceHref}>{workspaceLabel}</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full dark:border-neutral-500 dark:text-white">
                  <a href="mailto:sales@bungeesupplychain.com?subject=Schedule%20a%20walkthrough">Schedule a walkthrough</a>
                </Button>
              </motion.div>
            </motion.div>
          </section>

          {/* Two paths */}
          <section className="bg-neutral-50/80 py-16 dark:bg-neutral-950/50 sm:py-20">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <SectionTitle
                eyebrow="Two entry points"
                title="Pick the surface that matches how you run freight."
                subtitle="Same data model underneath — different emphasis for the teams who live in the software every day."
              />
              <div className="mt-12 grid gap-5 md:grid-cols-2">
                {[
                  {
                    icon: Gauge,
                    title: "Bungee Connect TMS",
                    tag: "Operations control",
                    body: "Live dispatch, exceptions, and driver touchpoints in a single calm console — tuned for brokers and 3PLs who coordinate complex moves.",
                  },
                  {
                    icon: Layers,
                    title: "Bungee Ledger Suite",
                    tag: "Revenue & audit",
                    body: "Invoices, accruals, and immutable audit trails without exporting to spreadsheets — built for finance leaders who sign off on every mile.",
                  },
                ].map((card) => (
                  <div
                    key={card.title}
                    className="group relative overflow-hidden rounded-2xl bg-white p-7 shadow-lift ring-1 ring-neutral-900/[0.04] transition-[box-shadow,transform] duration-300 ease-out-soft hover:-translate-y-0.5 hover:shadow-[0_20px_48px_-12px_rgba(15,23,42,0.14)] dark:bg-neutral-900 dark:ring-white/[0.06] dark:hover:shadow-[0_22px_50px_-10px_rgba(0,0,0,0.55)]"
                  >
                    <div
                      className="pointer-events-none absolute -right-10 -top-14 h-36 w-36 rounded-full bg-gradient-to-br from-brand/18 via-orange-400/10 to-transparent blur-2xl dark:from-brand/25 dark:via-orange-400/15"
                      aria-hidden
                    />
                    <div className="relative">
                      <card.icon className="h-9 w-9 text-brand dark:text-brand-400" strokeWidth={1.25} />
                      <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500 dark:text-white/85">{card.tag}</p>
                      <h3 className="mt-2 text-xl font-semibold tracking-tight text-neutral-900 dark:text-white">{card.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-white/90">{card.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Your business */}
          <section className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-white via-white to-neutral-50/95 p-10 shadow-lift ring-1 ring-neutral-900/[0.04] dark:from-neutral-900 dark:via-neutral-900 dark:to-neutral-950 dark:ring-white/[0.06] sm:p-14">
              <div className="relative mx-auto max-w-3xl text-center">
                <h2 className="text-balance text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-3xl">
                  Your lanes. Your policies. Our dependable backbone.
                </h2>
                <p className="mt-4 text-pretty text-base leading-relaxed text-neutral-600 dark:text-white/90 sm:text-lg">
                  Great logistics software is not about novelty — it is about reducing cognitive load. We focus on four foundations so your team can
                  ship with confidence, not heroics.
                </p>
              </div>
              <div className="relative mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    icon: Boxes,
                    title: "Core infrastructure",
                    text: "Hosting-ready patterns, structured entities, and predictable APIs — fewer glue scripts holding the business together.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Embedded transport logic",
                    text: "Statuses, transitions, and guardrails that mirror how freight actually moves — extend where you need, not everywhere.",
                  },
                  {
                    icon: SlidersHorizontal,
                    title: "Operator-grade customization",
                    text: "Role-aware screens and saved views so dispatch, billing, and leadership each see what matters without stepping on each other.",
                  },
                  {
                    icon: Brain,
                    title: "AI where it earns trust",
                    text: "Automation that cites sources: structured events, documents, and rules — so suggestions feel accountable, not magical.",
                  },
                ].map((b) => (
                  <div
                    key={b.title}
                    className="rounded-2xl bg-white/95 p-5 shadow-md ring-1 ring-neutral-900/[0.035] backdrop-blur-sm dark:bg-neutral-950/70 dark:ring-white/[0.06]"
                  >
                    <b.icon className="h-8 w-8 text-brand dark:text-brand-400" strokeWidth={1.25} />
                    <h3 className="mt-4 text-sm font-semibold text-neutral-900 dark:text-white">{b.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-white/85">{b.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Capabilities */}
          <section className="bg-neutral-50/70 py-16 dark:bg-neutral-950/40 sm:py-20">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <SectionTitle
                eyebrow="How it shows up Monday morning"
                title="Three assistants your team did not know they needed."
                subtitle="Not mascots — concrete workflows that remove swivel-chair work and keep conversations tied to real loads."
              />
              <div className="mt-12 grid gap-6 lg:grid-cols-3">
                {[
                  {
                    name: "Inbox Fabric",
                    hook: "Turns unstructured updates into structured tasks.",
                    body: "Email, EDI pings, and portal notes land as traceable work items with load context — so nothing important evaporates in a thread.",
                  },
                  {
                    name: "Shipment Atlas",
                    hook: "One narrative per shipment, always current.",
                    body: "Timeline, documents, and financial touchpoints in a single scroll — built for handoffs between dispatch, drivers, and billing.",
                  },
                  {
                    name: "Launch Concierge",
                    hook: "Onboarding that respects how you already work.",
                    body: "Guided setup, sample data, and health checks — so your first production week feels rehearsed, not improvised.",
                  },
                ].map((c, i) => (
                  <motion.div
                    key={c.name}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      delay: i * 0.06,
                      duration: reducedMotion ? 0.01 : 0.5,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="rounded-2xl bg-white p-6 shadow-lift ring-1 ring-neutral-900/[0.04] dark:bg-neutral-900 dark:ring-white/[0.06]"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-600 dark:text-brand-400">{c.name}</p>
                    <p className="mt-3 text-base font-medium text-neutral-900 dark:text-white">{c.hook}</p>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-white/90">{c.body}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Proof */}
          <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <SectionTitle
              eyebrow="Why teams bet the day on Bungee"
              title="Proof lives in the workflow — not the slide deck."
              subtitle="Numbers below reflect design targets for our reference deployment; your mileage depends on volume, integrations, and policy."
            />
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { k: "15+", l: "Core entities", d: "Loads, parties, assets, invoices, and audit events modeled coherently from day one." },
                { k: "< 2s", l: "Target interaction budget", d: "Dashboard and table routes optimized for dense review sessions — fewer spinners, more decisions." },
                { k: "100%", l: "RBAC on every route", d: "Permissions follow the user — not the page — so contractors and HQ can share one tenant safely." },
                { k: "24/7", l: "Runbooks for hosted tiers", d: "Operational playbooks and escalation paths for teams who treat uptime as part of the brand promise." },
              ].map((s) => (
                <div
                  key={s.l}
                  className="rounded-2xl bg-white p-6 text-left shadow-md ring-1 ring-neutral-900/[0.04] dark:bg-neutral-900 dark:ring-white/[0.06]"
                >
                  <p className="text-3xl font-semibold tabular-nums tracking-tight text-neutral-900 dark:text-white">{s.k}</p>
                  <p className="mt-2 text-sm font-semibold text-neutral-800 dark:text-white/95">{s.l}</p>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-white/85">{s.d}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="border-t border-neutral-200/70 bg-gradient-to-br from-brand/12 via-background to-background py-16 dark:border-neutral-800/60 dark:from-brand/18 sm:py-20">
            <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
              <h2 className="text-balance text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-3xl">
                Build with us — or buy time back while we integrate.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-neutral-600 dark:text-white/90">
                Whether you are replacing a brittle legacy stack or standing up a new brokerage, we meet you where you are — with clear milestones
                and zero mystery pricing conversations.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button asChild size="lg" className="rounded-full px-8 shadow-lift">
                  <a href="mailto:sales@bungeesupplychain.com?subject=Talk%20to%20sales">Talk to sales</a>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full dark:border-neutral-500 dark:text-white">
                  <Link href="/sign-in">Log in</Link>
                </Button>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-neutral-200/70 bg-white/60 dark:border-neutral-800/60 dark:bg-neutral-950/50">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.2fr_1fr_1fr]">
            <div>
              <Image
                src="/logo.png"
                alt="Bungee Supply Chain"
                width={180}
                height={46}
                className="h-8 w-auto object-contain object-left opacity-90 dark:opacity-95"
              />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-neutral-600 dark:text-white/85">
                Bungee Supply Chain builds serious software for teams who move freight — without turning your operation into a science project.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-white/80">Contact</p>
              <ul className="mt-4 space-y-3 text-sm text-neutral-700 dark:text-white/90">
                <li>
                  <a href="mailto:hello@bungeesupplychain.com" className="inline-flex items-center gap-2 font-medium hover:text-brand dark:hover:text-brand-400">
                    <Mail className="h-4 w-4 shrink-0 opacity-70" aria-hidden />
                    hello@bungeesupplychain.com
                  </a>
                </li>
                <li>
                  <a href="tel:+18885551234" className="inline-flex items-center gap-2 font-medium hover:text-brand dark:hover:text-brand-400">
                    <Phone className="h-4 w-4 shrink-0 opacity-70" aria-hidden />
                    +1 (888) 555-1234
                  </a>
                </li>
              </ul>
            </div>
            <div className="sm:col-span-2 lg:col-span-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-white/80">Product</p>
              <ul className="mt-4 space-y-2 text-sm text-neutral-700 dark:text-white/90">
                <li>
                  <Link href={workspaceHref} className="hover:text-brand dark:hover:text-brand-400">
                    Workspace
                  </Link>
                </li>
                <li>
                  <Link href="/sign-in" className="hover:text-brand dark:hover:text-brand-400">
                    Login
                  </Link>
                </li>
                <li>
                  <a href="mailto:sales@bungeesupplychain.com" className="hover:text-brand dark:hover:text-brand-400">
                    Talk to sales
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-neutral-200/60 py-5 text-center text-xs text-neutral-500 dark:border-white/10 dark:text-white/75">
            © {new Date().getFullYear()} Bungee Supply Chain. All rights reserved.
          </div>
        </footer>
      </div>
    </div>
  );
}
