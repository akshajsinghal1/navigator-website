import Link from "next/link";
import BriefingDate from "@/components/Common/BriefingDate";

/* ─────────────────────────────────────────────────────────
   KPI tile data for the in-hero product mockup
───────────────────────────────────────────────────────── */
type KpiTile = {
  label: string;
  value: string;
  icon?: string;
  cls: string;
  tileCls: string;
  spark: string;
  sparkColor: string;
};

const kpis: KpiTile[] = [
  {
    label: "Revenue Growth",
    value: "+8.4%",
    cls: "text-emerald-600 dark:text-emerald-400",
    tileCls:
      "bg-emerald-50 border-emerald-100 dark:bg-emerald-500/10 dark:border-emerald-500/20",
    spark: "0,14 8,11 16,9 24,7 32,5 48,2",
    sparkColor: "#22c55e",
  },
  {
    label: "Op. Efficiency",
    value: "+5.2%",
    cls: "text-blue-600 dark:text-blue-400",
    tileCls:
      "bg-blue-50 border-blue-100 dark:bg-blue-500/10 dark:border-blue-500/20",
    spark: "0,15 8,13 16,11 24,9 32,7 48,4",
    sparkColor: "#3b82f6",
  },
  {
    label: "Inventory Risk",
    value: "Elevated",
    icon: "⚠",
    cls: "text-orange-600 dark:text-orange-400",
    tileCls:
      "bg-orange-50 border-orange-100 dark:bg-orange-500/10 dark:border-orange-500/20",
    spark: "0,10 8,8 16,12 24,7 32,11 48,9",
    sparkColor: "#f97316",
  },
  {
    label: "Potential Savings",
    value: "$420K",
    cls: "text-violet-600 dark:text-violet-400",
    tileCls:
      "bg-violet-50 border-violet-100 dark:bg-violet-500/10 dark:border-violet-500/20",
    spark: "0,15 8,13 16,11 24,9 32,6 48,3",
    sparkColor: "#8b5cf6",
  },
];

/* Tiny sparkline for KPI tiles */
const CompactSparkline = ({
  points,
  stroke,
}: {
  points: string;
  stroke: string;
}) => (
  <svg
    viewBox="0 0 48 16"
    className="h-3.5 w-full"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <polyline
      points={points}
      fill="none"
      stroke={stroke}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* Check icon for trust badges */
const CheckMark = () => (
  <svg
    width="12"
    height="10"
    viewBox="0 0 16 13"
    className="fill-primary shrink-0"
  >
    <path d="M5.8535 12.6631C5.65824 12.8584 5.34166 12.8584 5.1464 12.6631L0.678505 8.1952C0.483242 7.99994 0.483242 7.68336 0.678505 7.4881L2.32921 5.83739C2.52467 5.64193 2.84166 5.64216 3.03684 5.83791L5.14622 7.95354C5.34147 8.14936 5.65859 8.14952 5.85403 7.95388L13.3797 0.420561C13.575 0.22513 13.8917 0.225051 14.087 0.420383L15.7381 2.07143C15.9333 2.26669 15.9333 2.58327 15.7381 2.77854L5.8535 12.6631Z" />
  </svg>
);

/* ─────────────────────────────────────────────────────────
   Hero component
───────────────────────────────────────────────────────── */
const Hero = () => {
  return (
    <>
      <section
        id="home"
        className="relative z-10 overflow-hidden bg-white pb-12 pt-[100px] dark:bg-gray-dark md:pt-[120px] lg:pb-0 xl:pt-[150px]"
      >
        <div className="container">
          <div className="-mx-4 flex flex-wrap items-center">

            {/* ══════════════════════════════════════════════
                Left column — copy
            ══════════════════════════════════════════════ */}
            <div className="w-full px-4 lg:w-5/12">
              <div className="pb-12 lg:pb-24 lg:pr-6">

                {/* Eyebrow label */}
                <p className="hero-animate hero-delay-1 mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
                  Daily Executive Briefing
                </p>

                {/* Headline */}
                <h1 className="hero-animate hero-delay-2 mb-5 text-[2.6rem] font-bold leading-[1.1] tracking-tight text-black dark:text-white sm:text-5xl">
                  Intelligence,
                  <br />
                  not dashboards.
                </h1>

                {/* Value proposition — one sentence */}
                <p className="hero-animate hero-delay-3 mb-4 text-base leading-relaxed text-body-color dark:text-body-color-dark sm:text-lg">
                  Navigator reads your Tableau data every morning and delivers a
                  personalized executive briefing to every leader.{" "}
                  <span className="font-semibold text-black dark:text-white">
                    What matters today. Why it matters. What to do about it.
                  </span>
                </p>

                {/* Predictive + daily supporting line */}
                <p className="hero-animate hero-delay-3 mb-8 text-base leading-relaxed text-body-color dark:text-body-color-dark">
                  It surfaces what matters today — what&apos;s already off track,
                  and what Navigator&apos;s predictive intelligence sees turning
                  red soon — not just what already changed.
                </p>

                {/* CTAs */}
                <div className="hero-animate hero-delay-4 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/#contact"
                    className="inline-flex items-center justify-center rounded-xs bg-primary px-8 py-4 text-base font-semibold text-white shadow-btn duration-300 ease-in-out hover:bg-primary/85 hover:shadow-btn-hover"
                  >
                    Request a Demo
                  </Link>
                  <Link
                    href="/#capabilities"
                    className="inline-flex items-center justify-center gap-2 rounded-xs border border-stroke bg-white px-8 py-4 text-base font-semibold text-black duration-300 ease-in-out hover:border-primary hover:text-primary dark:border-strokedark dark:bg-white/5 dark:text-white dark:hover:border-primary dark:hover:text-primary"
                  >
                    {/* Play triangle */}
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 14 16"
                      fill="currentColor"
                      className="shrink-0"
                    >
                      <path d="M0 1.5C0 0.67 0.895 0.168 1.6 0.6l11.2 6.5c.7.406.7 1.394 0 1.8L1.6 15.4C.895 15.832 0 15.33 0 14.5V1.5Z" />
                    </svg>
                    Watch 2-Min Walkthrough
                  </Link>
                </div>

                {/* Trust badges */}
                <div className="hero-animate hero-delay-5 mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-body-color dark:text-body-color-dark">
                  {[
                    "Works with existing Tableau",
                    "Zero rebuilding required",
                    "Enterprise-ready security",
                  ].map((t, i) => (
                    <span key={i} className="flex items-center gap-1.5">
                      <CheckMark />
                      {t}
                    </span>
                  ))}
                </div>

              </div>
            </div>

            {/* ══════════════════════════════════════════════
                Right column — product mockup
            ══════════════════════════════════════════════ */}
            <div className="w-full px-4 lg:w-7/12">
              <div className="hero-animate hero-delay-3 relative">

                {/* Ambient glow behind the card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-8 -z-10 rounded-3xl"
                  style={{
                    background:
                      "radial-gradient(ellipse at 55% 45%, rgba(240,106,49,0.16) 0%, transparent 65%)",
                    filter: "blur(28px)",
                  }}
                />

                {/* ── 3-D perspective wrapper ───────────── */}
                <div className="mockup-3d mockup-shadow overflow-hidden rounded-xl border border-stroke dark:border-strokedark">

                  {/* Browser chrome — macOS style */}
                  <div className="flex items-center border-b border-stroke/60 bg-[#e8eaed] px-3 py-2 dark:border-white/10 dark:bg-[#0d0f14]">
                    {/* Traffic lights */}
                    <div className="flex shrink-0 items-center gap-1.5">
                      <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                      <div className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                      <div className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                    </div>
                    {/* URL bar */}
                    <div className="mx-auto flex items-center gap-1.5 rounded-md bg-white/80 px-3 py-1 text-[10px] text-gray-500 dark:bg-white/8 dark:text-gray-400">
                      <svg
                        width="8"
                        height="9"
                        viewBox="0 0 12 14"
                        fill="none"
                        className="opacity-50"
                      >
                        <rect
                          x="1" y="5" width="10" height="8" rx="1.5"
                          stroke="currentColor" strokeWidth="1.4"
                        />
                        <path
                          d="M4 5V4a2 2 0 014 0v1"
                          stroke="currentColor" strokeWidth="1.4"
                        />
                      </svg>
                      navigator.app / briefing / executive
                    </div>
                    {/* Spacer balances URL bar centering */}
                    <div className="w-14 shrink-0" />
                  </div>

                  {/* App nav bar — dark brand strip */}
                  <div className="flex items-center justify-between bg-[#0f1219] px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      {/* Navigator icon */}
                      <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary">
                        <svg
                          width="11" height="11"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="white"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polygon points="3 11 22 2 13 21 11 13 3 11" />
                        </svg>
                      </div>
                      <span className="text-sm font-bold text-white">Navigator</span>
                      <span className="text-white/25">·</span>
                      <span className="text-xs text-white/60">Executive Briefing</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <BriefingDate className="text-xs text-white/40" />
                      <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-2 py-0.5 text-xs font-semibold text-white">
                        <span className="live-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Today
                      </span>
                    </div>
                  </div>

                  {/* ── App content ────────────────────── */}
                  <div className="bg-white px-4 pt-3.5 pb-4 dark:bg-gray-dark">

                    {/* Briefing title row */}
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px] text-body-color dark:text-body-color-dark">
                          Today&apos;s Executive Briefing
                        </p>
                        <p className="text-sm font-bold text-black dark:text-white">
                          Operations — 3 signals require attention
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-orange-100 px-2.5 py-1 text-[10px] font-bold text-orange-600 dark:bg-orange-500/20 dark:text-orange-400">
                        ⚠ Elevated
                      </span>
                    </div>

                    {/* KPI tiles — 4 across */}
                    <div className="mb-3 grid grid-cols-4 gap-2">
                      {kpis.map((k, i) => (
                        <div
                          key={i}
                          className={`rounded-lg border p-2 ${k.tileCls}`}
                        >
                          <p className="mb-0.5 text-[9px] leading-tight text-body-color dark:text-body-color-dark">
                            {k.label}
                          </p>
                          <p className={`text-xs font-bold ${k.cls}`}>
                            {k.icon && (
                              <span className="mr-0.5">{k.icon}</span>
                            )}
                            {k.value}
                          </p>
                          <div className="mt-1">
                            <CompactSparkline
                              points={k.spark}
                              stroke={k.sparkColor}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Revenue trend mini chart */}
                    <div className="mb-3 rounded-lg border border-stroke bg-gray-light p-2.5 dark:border-strokedark dark:bg-black/20">
                      <p className="mb-1.5 text-[9px] font-semibold uppercase tracking-wide text-body-color dark:text-body-color-dark">
                        Revenue — 8-Week Trend
                      </p>
                      <svg
                        viewBox="0 0 380 44"
                        className="w-full"
                        style={{ height: "40px" }}
                        aria-hidden="true"
                        preserveAspectRatio="none"
                      >
                        <defs>
                          <linearGradient
                            id="hero-chart-grad"
                            x1="0" y1="0" x2="0" y2="1"
                          >
                            <stop
                              offset="0%"
                              stopColor="#22c55e"
                              stopOpacity="0.22"
                            />
                            <stop
                              offset="100%"
                              stopColor="#22c55e"
                              stopOpacity="0"
                            />
                          </linearGradient>
                        </defs>
                        {/* Grid lines */}
                        {[11, 22, 33].map((y) => (
                          <line
                            key={y}
                            x1="0" y1={y} x2="380" y2={y}
                            stroke="#e3e8ef"
                            strokeWidth="0.5"
                            strokeOpacity="0.7"
                          />
                        ))}
                        {/* Gradient fill */}
                        <path
                          d="M0,38 L53,34 L106,28 L160,32 L213,24 L267,17 L320,10 L380,3 L380,44 L0,44 Z"
                          fill="url(#hero-chart-grad)"
                        />
                        {/* Trend line — drawn via CSS @keyframes */}
                        <polyline
                          className="hero-chart-line"
                          points="0,38 53,34 106,28 160,32 213,24 267,17 320,10 380,3"
                          fill="none"
                          stroke="#22c55e"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeDasharray="430"
                          strokeDashoffset="430"
                        />
                        {/* End dot fades in after line draws */}
                        <circle
                          className="hero-chart-dot"
                          cx="380" cy="3" r="3.5"
                          fill="#22c55e"
                        />
                      </svg>
                    </div>

                    {/* Action rows — compact table */}
                    <div className="space-y-1.5">
                      {[
                        {
                          emoji: "⚠",
                          iconCls: "bg-orange-100 dark:bg-orange-500/20",
                          labelCls: "text-orange-600 dark:text-orange-400",
                          label: "Top Concern",
                          value: "Supplier Delays — East Region",
                          badge: "12 days",
                        },
                        {
                          emoji: "→",
                          iconCls: "bg-primary/10 dark:bg-primary/20",
                          labelCls: "text-primary",
                          label: "Recommended Action",
                          value: "Review Supplier Allocation",
                          badge: "Immediate",
                        },
                        {
                          emoji: "👤",
                          iconCls: "bg-gray-100 dark:bg-white/10",
                          labelCls:
                            "text-body-color dark:text-body-color-dark",
                          label: "Owner",
                          value: "Operations Team",
                          badge: "Procurement",
                        },
                      ].map((a, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2.5 rounded-lg border border-stroke bg-white px-2.5 py-1.5 dark:border-strokedark dark:bg-gray-dark"
                        >
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs ${a.iconCls}`}
                          >
                            {a.emoji}
                          </span>
                          <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
                            <p className="min-w-0 truncate text-[11px]">
                              <span className={`font-semibold uppercase ${a.labelCls}`}>
                                {a.label}
                              </span>
                              <span className="mx-1 text-stroke-stroke dark:text-stroke-dark">
                                ·
                              </span>
                              <span className="font-semibold text-black dark:text-white">
                                {a.value}
                              </span>
                            </p>
                            <span className="shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-[9px] font-medium text-body-color dark:bg-white/10 dark:text-body-color-dark">
                              {a.badge}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                  </div>{/* /app content */}
                </div>{/* /mockup-3d */}
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
