"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import BriefingDate from "@/components/Common/BriefingDate";

/* ─────────────────────────────────────────────────────────────
   Sub-components
───────────────────────────────────────────────────────────── */

/** Tiny 60×24 sparkline rendered inside a KPI tile */
const Sparkline = ({
  points,
  stroke,
}: {
  points: string;
  stroke: string;
}) => (
  <svg
    viewBox="0 0 60 24"
    className="h-5 w-full"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <polyline
      points={points}
      fill="none"
      stroke={stroke}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Circular arc showing Forecast Confidence at 92% */
const ConfidenceRing = () => {
  // r=18, circumference = 2π×18 ≈ 113.1 → 92% ≈ 104.1
  return (
    <div className="flex items-center justify-center gap-2">
      <svg viewBox="0 0 48 48" width="36" height="36" aria-hidden="true">
        <circle
          cx="24" cy="24" r="18"
          fill="none"
          stroke="#f06a31"
          strokeOpacity="0.18"
          strokeWidth="3.5"
        />
        <circle
          cx="24" cy="24" r="18"
          fill="none"
          stroke="#f06a31"
          strokeWidth="3.5"
          strokeDasharray="104 113"
          strokeLinecap="round"
          transform="rotate(-90 24 24)"
        />
      </svg>
      <span className="text-xs font-bold text-primary">92%</span>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   KPI tile data
───────────────────────────────────────────────────────────── */
const kpiTiles = [
  {
    label: "Revenue Growth",
    value: "+8.4%",
    valueCls: "text-emerald-600 dark:text-emerald-400",
    tileCls: "bg-emerald-50 border-emerald-100 dark:bg-emerald-500/10 dark:border-emerald-500/20",
    sparkPoints: "0,20 12,17 24,13 36,10 48,7 60,3",
    sparkStroke: "#22c55e",
  },
  {
    label: "Operational Efficiency",
    value: "+5.2%",
    valueCls: "text-blue-600 dark:text-blue-400",
    tileCls: "bg-blue-50 border-blue-100 dark:bg-blue-500/10 dark:border-blue-500/20",
    sparkPoints: "0,22 12,19 24,17 36,14 48,11 60,8",
    sparkStroke: "#3b82f6",
  },
  {
    label: "Forecast Confidence",
    value: null, // rendered as ring
    valueCls: "text-primary",
    tileCls: "bg-primary/5 border-primary/15",
    sparkPoints: null,
    sparkStroke: null,
  },
  {
    label: "Inventory Risk",
    value: "Elevated",
    icon: "⚠",
    valueCls: "text-orange-600 dark:text-orange-400",
    tileCls: "bg-orange-50 border-orange-100 dark:bg-orange-500/10 dark:border-orange-500/20",
    sparkPoints: "0,16 12,13 24,17 36,11 48,15 60,12",
    sparkStroke: "#f97316",
  },
  {
    label: "Potential Savings",
    value: "$420K",
    valueCls: "text-violet-600 dark:text-violet-400",
    tileCls: "bg-violet-50 border-violet-100 dark:bg-violet-500/10 dark:border-violet-500/20",
    sparkPoints: "0,22 12,19 24,16 36,13 48,10 60,7",
    sparkStroke: "#8b5cf6",
  },
];

/* ─────────────────────────────────────────────────────────────
   Action rows
───────────────────────────────────────────────────────────── */
const actions = [
  {
    emoji: "⚠",
    iconCls: "bg-orange-100 dark:bg-orange-500/20",
    labelCls: "text-orange-600 dark:text-orange-400",
    label: "Top Concern",
    value: "Supplier Delays — East Region",
    sub: "Risk window: 12 days · 3 SKUs affected",
  },
  {
    emoji: "→",
    iconCls: "bg-primary/10 dark:bg-primary/20",
    labelCls: "text-primary",
    label: "Recommended Action",
    value: "Review Supplier Allocation",
    sub: "Prioritize top 2 vendors this week",
  },
  {
    emoji: "👤",
    iconCls: "bg-gray-100 dark:bg-white/10",
    labelCls: "text-body-color dark:text-body-color-dark",
    label: "Owner",
    value: "Operations Team",
    sub: "Procurement & Supply Chain",
  },
];

/* ─────────────────────────────────────────────────────────────
   Left-side benefit bullets
───────────────────────────────────────────────────────────── */
const benefits = [
  { icon: "↑", text: "Performance & revenue signals" },
  { icon: "⚠", text: "Risk alerts with business context" },
  { icon: "→", text: "Prioritized actions with clear owners" },
];

/* ─────────────────────────────────────────────────────────────
   Main component
───────────────────────────────────────────────────────────── */
const DailyBriefingPreview = () => {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        /* Reveal left-column text elements */
        const reveals = wrap.querySelectorAll<HTMLElement>(".brief-reveal");
        reveals.forEach((el, i) =>
          setTimeout(() => el.classList.add("is-visible"), i * 80),
        );

        /* Stagger-in KPI tiles */
        const tiles = wrap.querySelectorAll<HTMLElement>(".kpi-tile");
        tiles.forEach((el, i) =>
          setTimeout(() => el.classList.add("is-visible"), 160 + i * 85),
        );

        /* Draw the chart line */
        const line = wrap.querySelector<SVGElement>(".chart-line");
        if (line) setTimeout(() => line.classList.add("is-drawn"), 220);

        io.disconnect();
      },
      { threshold: 0.12 },
    );

    io.observe(wrap);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="briefing-preview"
      className="overflow-hidden py-16 md:py-20 lg:py-28 bg-gray-light dark:bg-bg-color-dark"
    >
      <div className="container">
        <div ref={wrapRef} className="-mx-4 flex flex-wrap items-center">

          {/* ── Left: minimal copy ─────────────────────────────── */}
          <div className="w-full px-4 lg:w-5/12">
            <div className="mb-14 max-w-[440px] lg:mb-0">

              <p className="brief-reveal reveal mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
                See Navigator in Action
              </p>

              <h2 className="brief-reveal reveal mb-5 text-3xl font-bold leading-tight tracking-tight text-black dark:text-white sm:text-4xl">
                One briefing.
                <br />
                <span className="text-primary">Everything that matters.</span>
              </h2>

              <p className="brief-reveal reveal mb-8 text-base text-body-color dark:text-body-color-dark sm:text-lg">
                Navigator reads your Tableau data each morning and delivers a
                role-aware intelligence brief to every leader. No hunting. No digging.
              </p>

              <ul className="brief-reveal reveal mb-10 space-y-3">
                {benefits.map((b, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-sm font-semibold text-black dark:text-white"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                      {b.icon}
                    </span>
                    {b.text}
                  </li>
                ))}
              </ul>

              <div className="brief-reveal reveal">
                <Link
                  href="/#contact"
                  className="inline-block rounded-xs bg-primary px-8 py-4 text-base font-semibold text-white shadow-btn duration-300 ease-in-out hover:bg-primary/85"
                >
                  Request a Demo
                </Link>
              </div>
            </div>
          </div>

          {/* ── Right: Briefing card mockup ──────────────────── */}
          <div className="w-full px-4 lg:w-7/12">
            <div className="relative">
              {/* Ambient glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-8 rounded-3xl bg-primary/8 blur-3xl dark:bg-primary/4"
              />

              <div className="relative overflow-hidden rounded-2xl border border-stroke shadow-feature-2 dark:border-strokedark">

                {/* ── Branded header ─────────────────────────── */}
                <div className="flex flex-col gap-2 bg-primary px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white/20">
                      <svg
                        width="13" height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="white"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polygon points="3 11 22 2 13 21 11 13 3 11" />
                      </svg>
                    </div>
                    <span className="text-sm font-bold text-white">Navigator</span>
                    <span className="text-white/40">·</span>
                    <span className="text-sm text-white/80">Executive Briefing</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-white/65">
                      <BriefingDate /> · 6:02 AM
                    </span>
                    <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-xs font-semibold text-white">
                      <span className="live-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Today
                    </span>
                  </div>
                </div>

                {/* ── KPI tiles ──────────────────────────────── */}
                <div className="bg-white px-4 pt-4 pb-3 dark:bg-gray-dark sm:px-5">
                  {/* Row 1 — 3 tiles */}
                  <div className="mb-3 grid grid-cols-3 gap-2.5">
                    {kpiTiles.slice(0, 3).map((t, i) => (
                      <div
                        key={i}
                        className={`kpi-tile rounded-xl border p-2.5 sm:p-3 ${t.tileCls}`}
                      >
                        <p className="mb-0.5 truncate text-xs text-body-color dark:text-body-color-dark">
                          {t.label}
                        </p>
                        {t.value !== null ? (
                          <p className={`text-base font-bold sm:text-lg ${t.valueCls}`}>
                            {"icon" in t && t.icon && (
                              <span className="mr-0.5 text-sm">{t.icon}</span>
                            )}
                            {t.value}
                          </p>
                        ) : null}
                        <div className="mt-1.5">
                          {t.sparkPoints ? (
                            <Sparkline points={t.sparkPoints} stroke={t.sparkStroke!} />
                          ) : (
                            <ConfidenceRing />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* Row 2 — 2 tiles */}
                  <div className="grid grid-cols-2 gap-2.5">
                    {kpiTiles.slice(3).map((t, i) => (
                      <div
                        key={i}
                        className={`kpi-tile rounded-xl border p-2.5 sm:p-3 ${t.tileCls}`}
                      >
                        <p className="mb-0.5 text-xs text-body-color dark:text-body-color-dark">
                          {t.label}
                        </p>
                        <p className={`text-base font-bold sm:text-lg ${t.valueCls}`}>
                          {"icon" in t && t.icon && (
                            <span className="mr-0.5 text-sm">{t.icon}</span>
                          )}
                          {t.value}
                        </p>
                        <div className="mt-1.5">
                          <Sparkline points={t.sparkPoints!} stroke={t.sparkStroke!} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ── Revenue trend area chart ────────────────── */}
                <div className="border-t border-stroke bg-white px-4 pb-1 pt-3.5 dark:border-strokedark dark:bg-gray-dark sm:px-5">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-body-color dark:text-body-color-dark">
                    Revenue Trend — Last 8 Weeks
                  </p>
                  <svg
                    viewBox="0 0 580 78"
                    className="w-full"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                    style={{ height: "72px" }}
                  >
                    <defs>
                      <linearGradient id="rev-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#22c55e" stopOpacity="0.22" />
                        <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {/* Subtle grid */}
                    {[20, 42, 62].map((y) => (
                      <line
                        key={y}
                        x1="0" y1={y} x2="580" y2={y}
                        stroke="#e3e8ef"
                        strokeWidth="0.6"
                        strokeOpacity="0.7"
                      />
                    ))}
                    {/* Gradient fill below line */}
                    <path
                      d="M0,70 L83,63 L166,55 L249,61 L332,49 L415,40 L498,30 L580,16 L580,78 L0,78 Z"
                      fill="url(#rev-grad)"
                    />
                    {/* Trend line — drawn by JS when in view */}
                    <polyline
                      className="chart-line"
                      points="0,70 83,63 166,55 249,61 332,49 415,40 498,30 580,16"
                      fill="none"
                      stroke="#22c55e"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="670"
                      strokeDashoffset="670"
                    />
                    {/* End dot (appears after line draws) */}
                    <circle
                      className="chart-end-dot"
                      cx="580" cy="16" r="4"
                      fill="#22c55e"
                    />
                  </svg>
                </div>

                {/* ── Action items ────────────────────────────── */}
                <div className="border-t border-stroke bg-gray-light px-4 py-4 dark:border-strokedark dark:bg-black/20 sm:px-5">
                  <div className="space-y-2">
                    {actions.map((a, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 rounded-xl border border-stroke bg-white p-3 shadow-one dark:border-strokedark dark:bg-gray-dark"
                      >
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-sm ${a.iconCls}`}
                        >
                          {a.emoji}
                        </span>
                        <div className="min-w-0">
                          <p className={`text-xs font-semibold uppercase tracking-wide ${a.labelCls}`}>
                            {a.label}
                          </p>
                          <p className="text-sm font-bold text-black dark:text-white">
                            {a.value}
                          </p>
                          <p className="text-xs text-body-color dark:text-body-color-dark">
                            {a.sub}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>{/* /card */}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default DailyBriefingPreview;
