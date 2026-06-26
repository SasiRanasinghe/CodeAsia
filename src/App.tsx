"use client";

import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  MouseEvent,
} from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useInView,
  LayoutGroup,
  stagger,
  animate,
} from "framer-motion";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Project {
  id: string;
  title: string;
  category: "Web App" | "Mobile" | "Enterprise" | "Cloud";
  description: string;
  stack: string[];
  metrics: string;
  color: string;
}

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  text: string;
  rating: number;
}

interface TechItem {
  name: string;
  icon: string;
  why: string;
  category: string;
}

interface FAQItem {
  q: string;
  a: string;
}

// ─── Animation Variants ───────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 20, delay },
  }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut", delay },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const cardReveal = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 90, damping: 20 },
  },
};

// ─── Magnetic Button ──────────────────────────────────────────────────────────

const MagneticButton: React.FC<{
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
}> = ({ children, className = "", onClick, disabled, type = "button" }) => {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 30 });
  const sy = useSpring(y, { stiffness: 300, damping: 30 });

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.35);
    y.set((e.clientY - cy) * 0.35);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      style={{ x: sx, y: sy }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      disabled={disabled}
      className={className}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </motion.button>
  );
};

// ─── Animated Logo ────────────────────────────────────────────────────────────

const CodeAsiaLogo: React.FC<{ size?: number; animate?: boolean }> = ({
  size = 40,
  animate: doAnimate = false,
}) => {
  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: { duration: 1.2, ease: "easeInOut" as const },
    },
  };
  const diamondVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: { duration: 0.9, ease: "easeOut" as const },
    },
  };

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      initial={doAnimate ? "hidden" : "visible"}
      animate="visible"
    >
      <motion.path
        d="M40 4 L76 40 L40 76 L4 40 Z"
        fill="#FF4D5A"
        variants={doAnimate ? { hidden: { opacity: 0, scale: 0.5 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "backOut" as const } } } : {}}
      />
      <motion.path
        d="M40 14 L66 40 L40 66 L14 40 Z"
        fill="#E8323F"
        opacity={0.45}
        variants={doAnimate ? { hidden: { opacity: 0 }, visible: { opacity: 0.45, transition: { duration: 0.4, delay: 0.3 } } } : {}}
      />
      <motion.path
        d="M28 56 L40 18 L52 56"
        stroke="white"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        variants={doAnimate ? pathVariants : {}}
        style={doAnimate ? { pathLength: 0 } : {}}
        transition={{ delay: 0.5 }}
      />
      <motion.path
        d="M32 42 L48 42"
        stroke="white"
        strokeWidth="5"
        strokeLinecap="round"
        variants={doAnimate ? { ...pathVariants, visible: { ...pathVariants.visible, transition: { duration: 0.6, ease: "easeOut" as const, delay: 1.1 } } } : {}}
      />
      <motion.path
        d="M12 32 Q40 28 68 48"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity={0.55}
        fill="none"
        variants={doAnimate ? { ...pathVariants, visible: { ...pathVariants.visible, transition: { duration: 0.8, ease: "easeOut" as const, delay: 1.3 } } } : {}}
      />
    </motion.svg>
  );
};

// ─── Section Label ────────────────────────────────────────────────────────────

const SectionLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.p
    variants={fadeUp}
    className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FF4D5A] mb-4"
  >
    {children}
  </motion.p>
);

// ─── Animated Counter ─────────────────────────────────────────────────────────

const AnimatedCounter: React.FC<{ target: string }> = ({ target }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView) return;
    const numMatch = target.match(/[\d.]+/);
    if (!numMatch) { setDisplay(target); return; }
    const end = parseFloat(numMatch[0]);
    const prefix = target.slice(0, target.indexOf(numMatch[0]));
    const suffix = target.slice(target.indexOf(numMatch[0]) + numMatch[0].length);
    const isDecimal = numMatch[0].includes(".");
    let start = 0;
    const steps = 60;
    const interval = setInterval(() => {
      start++;
      const progress = start / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      const cur = end * eased;
      setDisplay(`${prefix}${isDecimal ? cur.toFixed(1) : Math.round(cur)}${suffix}`);
      if (start >= steps) clearInterval(interval);
    }, 2000 / steps);
    return () => clearInterval(interval);
  }, [inView, target]);

  return <span ref={ref}>{display}</span>;
};

// ─── Data ─────────────────────────────────────────────────────────────────────

const PROJECTS: Project[] = [
  {
    id: "p1",
    title: "Vantage Commerce Platform",
    category: "Web App",
    description: "Full-stack multi-tenant SaaS commerce engine processing $280M+ GMV annually. Real-time inventory, dynamic pricing, and embedded checkout.",
    stack: ["Next.js", "Go", "PostgreSQL", "Redis", "Stripe"],
    metrics: "$280M GMV · 99.99% uptime",
    color: "#FF4D5A",
  },
  {
    id: "p2",
    title: "Meridian Health iOS & Android",
    category: "Mobile",
    description: "Patient engagement app for a 40-hospital network. Appointment booking, telehealth, medication reminders, and FHIR-compliant records access.",
    stack: ["React Native", "TypeScript", "Node.js", "HL7 FHIR"],
    metrics: "2.1M active patients · 4.9★ App Store",
    color: "#7C3AED",
  },
  {
    id: "p3",
    title: "Nexus ERP Migration",
    category: "Enterprise",
    description: "Zero-downtime migration of a 22-year-old legacy Oracle ERP to a modern microservices architecture across 6 business units.",
    stack: ["Java Spring", "Kafka", "AWS", "Terraform", "Kubernetes"],
    metrics: "6 BUs · 0 downtime · 18 months",
    color: "#0EA5E9",
  },
  {
    id: "p4",
    title: "Synapse Data Platform",
    category: "Cloud",
    description: "Real-time analytics infrastructure ingesting 4TB/day from 120 IoT edge devices across Southeast Asian logistics operations.",
    stack: ["AWS Kinesis", "Spark", "dbt", "Snowflake", "Grafana"],
    metrics: "4TB/day · 120 edge nodes",
    color: "#10B981",
  },
  {
    id: "p5",
    title: "Kova Fintech Dashboard",
    category: "Web App",
    description: "Regulatory-compliant trading dashboard for institutional clients. Sub-50ms quote latency, portfolio risk engine, and MAS-compliant audit trails.",
    stack: ["React", "WebSockets", "Rust", "TimescaleDB"],
    metrics: "<50ms latency · MAS compliant",
    color: "#F59E0B",
  },
  {
    id: "p6",
    title: "Stratum Field Mobile",
    category: "Mobile",
    description: "Offline-first field operations app for 3,000 technicians. Automated work orders, GPS routing, and AR-assisted equipment diagnostics.",
    stack: ["Flutter", "SQLite", "ARKit", "AWS IoT"],
    metrics: "3,000 techs · offline-first",
    color: "#EC4899",
  },
];

const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Sarah Chen",
    role: "CTO",
    company: "Vantage Commerce",
    avatar: "SC",
    text: "CodeAsia rebuilt our entire platform without a single hour of downtime. Their engineers think in systems, not just features — it's a rare quality that changed how our whole engineering org operates.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Marcus Ihejirika",
    role: "VP Engineering",
    company: "Meridian Health",
    avatar: "MI",
    text: "We interviewed 11 agencies. CodeAsia were the only team that read our FHIR documentation before the first call. They shipped the MVP in 6 weeks. Our compliance team still talks about it.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Priya Nambiar",
    role: "Head of Product",
    company: "Kova Fintech",
    avatar: "PN",
    text: "The sub-50ms latency target looked impossible. Three other firms said no. CodeAsia came back with a Rust-based architecture spec in 48 hours. We hit 38ms in production.",
    rating: 5,
  },
  {
    id: "t4",
    name: "David Lim",
    role: "CEO",
    company: "Stratum Ops",
    avatar: "DL",
    text: "The offline-first design turned out to be the product's killer feature — something we hadn't even fully envisioned in the brief. That kind of initiative is why we've renewed three times.",
    rating: 5,
  },
];

const TECH_STACK: TechItem[] = [
  { name: "Next.js", icon: "▲", category: "Frontend", why: "App Router enables server components that dramatically reduce JS bundle size. Your users load pages faster — measurably." },
  { name: "TypeScript", icon: "TS", category: "Language", why: "Strict typing eliminates an entire class of production bugs. We've seen it reduce post-launch defect rates by 40–60% on comparable projects." },
  { name: "Tailwind CSS", icon: "tw", category: "Styling", why: "Utility-first CSS scales with team size. No specificity wars, no dead CSS, and design tokens enforced at the class level." },
  { name: "Framer Motion", icon: "FM", category: "Animation", why: "Physics-based spring animations match how objects behave in the real world. Users don't notice it — they just feel the quality." },
  { name: "React Query", icon: "RQ", category: "Data", why: "Automatic background refetch, stale-while-revalidate, and optimistic mutations. Your UI stays fresh without you managing cache invalidation manually." },
  { name: "Radix UI", icon: "◈", category: "Components", why: "Headless, WAI-ARIA compliant primitives. Accessibility comes standard. We style them; you own the experience." },
  { name: "Kubernetes", icon: "⎈", category: "Infrastructure", why: "Declarative infrastructure means your deployment is reproducible and auditable. Rollbacks take 30 seconds, not 3 hours." },
  { name: "PostgreSQL", icon: "🐘", category: "Database", why: "Battle-tested for 35 years. JSONB for flexibility, full-text search, partitioning for scale — one database that doesn't demand a second." },
];

const FAQ_ITEMS: FAQItem[] = [
  {
    q: "How quickly can you start a new project?",
    a: "Our standard onboarding is 5 business days from signed contract to first sprint kickoff. For urgent engagements, we've mobilised teams in 48 hours — we keep a small bench of senior engineers available for exactly this reason.",
  },
  {
    q: "Do you work with early-stage startups or only enterprise clients?",
    a: "Both. About 40% of our work is with seed-to-Series B startups where we serve as the technical co-founder or initial engineering team. The other 60% is enterprise augmentation and full-cycle system builds. The diagnostic process is the same either way.",
  },
  {
    q: "What does the 3-day Technical Diagnostic include?",
    a: "We review your current architecture (or greenfield requirements), run a codebase audit if applicable, map your team's constraints, and produce a full Technical Brief: architecture recommendations, risk register, delivery plan, and realistic cost range. You own the document regardless of next steps.",
  },
  {
    q: "How do you handle IP and source code ownership?",
    a: "All IP generated during an engagement belongs to you from day one. We use a standard Work-for-Hire agreement. Our engineers sign individual IP assignment clauses. There are no surprise licensing clauses — a lawyer has reviewed every word of our standard contract.",
  },
  {
    q: "What time zones does your team operate in?",
    a: "Our core engineering team operates UTC+7 (Vietnam) and UTC+8 (Singapore/Philippines). We overlap cleanly with APAC and have a 4-hour daily overlap window with European teams. For US clients, we dedicate a senior lead who works a shifted schedule with 3 hours of same-day sync time.",
  },
  {
    q: "What happens after the project is delivered?",
    a: "All projects include a 30-day post-launch SRE window at no charge. After that, we offer tiered retainer support (Observability, On-call, and Full Augmentation). About 70% of project clients convert to a retainer — not because we lock them in, but because continuity produces better outcomes.",
  },
];

const STATS = [
  { value: "200+", label: "Engineers Deployed" },
  { value: "98%", label: "Client Retention" },
  { value: "<4wk", label: "MVP to Launch" },
  { value: "100%", label: "Uptime SLA" },
  { value: "12+", label: "Countries" },
  { value: "$2B+", label: "Client Revenue Enabled" },
];

const FILTER_CATS = ["All", "Web App", "Mobile", "Enterprise", "Cloud"] as const;

// ─── Main Component ───────────────────────────────────────────────────────────

export default function CodeAsiaV2() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("");
  const [projectFilter, setProjectFilter] = useState<string>("All");
  const [activeTech, setActiveTech] = useState<TechItem | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [testimIdx, setTestimIdx] = useState(0);
  const [calcPlatform, setCalcPlatform] = useState<"Web" | "Mobile" | "Both">("Web");
  const [calcScreens, setCalcScreens] = useState(15);
  const [calcSpeed, setCalcSpeed] = useState<"Standard" | "Express">("Standard");
  const [form, setForm] = useState({ name: "", email: "", company: "", budget: "", message: "" });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitState, setSubmitState] = useState<"idle" | "loading" | "success">("idle");
  const [activeServiceTab, setActiveServiceTab] = useState(0);

  // Scroll + nav highlighting
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const ids = ["services", "work", "process", "stack", "about", "contact"];
      for (const id of [...ids].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 150) { setActiveNav(id); break; }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Testimonial autoplay
  useEffect(() => {
    const t = setInterval(() => setTestimIdx(i => (i + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(t);
  }, []);

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileOpen(false);
  }, []);

  // Calc estimate
  const calcEstimate = () => {
    const base = calcPlatform === "Both" ? 16 : 8;
    const screenMult = calcScreens / 10;
    const speedMult = calcSpeed === "Express" ? 0.65 : 1;
    const weeks = Math.round(base * screenMult * speedMult);
    const minCost = weeks * (calcSpeed === "Express" ? 18 : 12);
    const maxCost = minCost * 1.4;
    return { weeks, minCost, maxCost };
  };

  const filteredProjects = PROJECTS.filter(
    p => projectFilter === "All" || p.category === projectFilter
  );

  const validateForm = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Name required";
    if (!form.email.trim()) errs.email = "Email required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Invalid email";
    if (!form.message.trim()) errs.message = "Please describe your project";
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    setSubmitState("loading");
    await new Promise(r => setTimeout(r, 2000));
    setSubmitState("success");
  };

  const est = calcEstimate();

  const NAV_LINKS = [
    { label: "Services", id: "services" },
    { label: "Work", id: "work" },
    { label: "Process", id: "process" },
    { label: "Stack", id: "stack" },
    { label: "About", id: "about" },
    { label: "Contact", id: "contact" },
  ];

  const SERVICES_DATA = [
    {
      title: "Custom Software",
      icon: "⌨",
      desc: "Full-stack web applications, native mobile apps, and robust API ecosystems engineered for performance and long-term maintainability.",
      tags: ["React / Next.js", "Node.js", "Go", "React Native", "GraphQL", "REST"],
      highlight: "End-to-end ownership from architecture to deployment.",
    },
    {
      title: "Cloud & DevOps",
      icon: "☁",
      desc: "Multi-cloud architecture, zero-downtime CI/CD pipelines, SRE practices, and infrastructure-as-code that eliminates deployment anxiety.",
      tags: ["AWS", "GCP", "Azure", "Kubernetes", "Terraform", "GitHub Actions"],
      highlight: "Your infra becomes a competitive advantage, not a liability.",
    },
    {
      title: "Product Design",
      icon: "◈",
      desc: "User-centred design systems backed by performance engineering. Every pixel earns its place; every flow reduces friction and drives conversion.",
      tags: ["Figma", "Design Systems", "A/B Testing", "Accessibility", "Framer Motion"],
      highlight: "Design and engineering in the same room, every sprint.",
    },
    {
      title: "Team Augmentation",
      icon: "⊕",
      desc: "Elite engineers embedded in your team within days. No ramp-up theatre — our talent integrates into your workflow, culture, and cadence instantly.",
      tags: ["Staff Augmentation", "Dedicated Teams", "CTO-as-a-Service", "Interim Leads"],
      highlight: "Senior talent, without the 6-month hiring timeline.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#060810] text-[#E2E4EF] antialiased overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,300;0,14..32,400;0,14..32,500;0,14..32,600;0,14..32,700;0,14..32,800;0,14..32,900;1,14..32,400&family=Space+Grotesk:wght@400;500;600;700&display=swap');
        *{box-sizing:border-box}
        html{scroll-behavior:smooth}
        body{font-family:'Inter',sans-serif}
        .font-display{font-family:'Space Grotesk',sans-serif}
        ::-webkit-scrollbar{width:5px}
        ::-webkit-scrollbar-track{background:#060810}
        ::-webkit-scrollbar-thumb{background:linear-gradient(180deg,#FF4D5A,#7C3AED);border-radius:3px}
        ::selection{background:rgba(255,77,90,0.3);color:#fff}

        .glass{background:rgba(255,255,255,0.03);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,0.07)}
        .glass-strong{background:rgba(15,17,30,0.7);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);border:1px solid rgba(255,255,255,0.09)}

        .gradient-coral{background:linear-gradient(135deg,#FF4D5A 0%,#FF8C60 100%)}
        .gradient-violet{background:linear-gradient(135deg,#7C3AED 0%,#A855F7 100%)}
        .gradient-border{background:linear-gradient(135deg,rgba(255,77,90,0.5),rgba(124,58,237,0.5));padding:1px;border-radius:16px}

        .text-coral{background:linear-gradient(135deg,#FF4D5A,#FF8C60);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
        .text-violet{background:linear-gradient(135deg,#7C3AED,#A855F7);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
        .text-slate-fade{background:linear-gradient(180deg,#E2E4EF 0%,#6B6F85 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}

        .glow-coral{box-shadow:0 0 35px rgba(255,77,90,0.3),0 0 70px rgba(255,77,90,0.1)}
        .glow-violet{box-shadow:0 0 35px rgba(124,58,237,0.3)}

        .hero-mesh{background-image:radial-gradient(ellipse 80% 50% at 50% -10%,rgba(255,77,90,0.15) 0%,transparent 60%),radial-gradient(ellipse 50% 40% at 80% 40%,rgba(124,58,237,0.1) 0%,transparent 50%)}
        .grid-pattern{background-image:linear-gradient(rgba(255,77,90,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,77,90,0.04) 1px,transparent 1px);background-size:56px 56px}

        .input-f{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:10px;color:#E2E4EF;padding:13px 16px;width:100%;font-size:15px;outline:none;transition:border-color .2s,box-shadow .2s}
        .input-f::placeholder{color:rgba(226,228,239,0.25)}
        .input-f:focus{border-color:rgba(255,77,90,0.5);box-shadow:0 0 0 3px rgba(255,77,90,0.1)}
        .input-f.err{border-color:rgba(255,77,90,0.7)}

        .tag-pill{display:inline-flex;align-items:center;padding:5px 13px;border-radius:999px;font-size:12px;font-weight:500;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.09);color:#8B8FA8;transition:all .2s}
        .tag-pill:hover{border-color:rgba(255,77,90,0.3);color:#FF4D5A}

        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes float2{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-8px) rotate(3deg)}}
        @keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
        @keyframes orbit{from{transform:rotate(0deg) translateX(120px) rotate(0deg)}to{transform:rotate(360deg) translateX(120px) rotate(-360deg)}}
        @keyframes pulse-dot{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.5;transform:scale(0.85)}}

        .float-1{animation:float 7s ease-in-out infinite}
        .float-2{animation:float2 5s ease-in-out infinite}
        .float-3{animation:float 9s ease-in-out infinite 2s}
        .pulse-dot{animation:pulse-dot 2s ease-in-out infinite}

        .section-divider{border:none;height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.06) 30%,rgba(255,255,255,0.06) 70%,transparent);margin:0}

        .tech-card{transition:all .25s;cursor:pointer}
        .tech-card:hover{border-color:rgba(255,77,90,0.35)!important;background:rgba(255,77,90,0.06)!important}
        .tech-card.active{border-color:rgba(255,77,90,0.5)!important;background:rgba(255,77,90,0.08)!important}

        .rating-star{color:#FF4D5A}

        .calc-btn{padding:10px 18px;border-radius:10px;font-size:13px;font-weight:600;border:1px solid rgba(255,255,255,0.1);background:rgba(255,255,255,0.04);color:#8B8FA8;cursor:pointer;transition:all .2s}
        .calc-btn.selected{background:linear-gradient(135deg,#FF4D5A,#FF8C60);border-color:transparent;color:#fff}

        input[type=range]{-webkit-appearance:none;width:100%;height:4px;border-radius:2px;background:rgba(255,255,255,0.1);outline:none}
        input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;border-radius:50%;background:linear-gradient(135deg,#FF4D5A,#FF8C60);cursor:pointer;box-shadow:0 0 8px rgba(255,77,90,0.5)}

        .accordion-content{overflow:hidden}
      `}</style>

      {/* ── NAVBAR ─────────────────────────────────────────────────────────── */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "glass-strong border-b border-white/[0.06]" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-[70px]">
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-3">
            <CodeAsiaLogo size={36} />
            <span className="font-display font-bold text-lg text-white">
              Code<span className="text-coral">Asia</span>
            </span>
          </button>

          <LayoutGroup id="nav">
            <div className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map(link => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-150"
                  style={{ color: activeNav === link.id ? "#E2E4EF" : "#5B5F75" }}
                >
                  {activeNav === link.id && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-lg"
                      style={{ background: "rgba(255,255,255,0.07)" }}
                      transition={{ type: "spring", stiffness: 400, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>

          <div className="hidden md:flex items-center gap-3">
            <MagneticButton
              onClick={() => scrollTo("contact")}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white gradient-coral glow-coral"
            >
              Request a Diagnostic
            </MagneticButton>
          </div>

          <button className="md:hidden text-[#8B8FA8]" onClick={() => setMobileOpen(!mobileOpen)}>
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
              {mobileOpen
                ? <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                : <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>}
            </svg>
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass-strong border-t border-white/[0.06] px-6 py-5 flex flex-col gap-4"
            >
              {NAV_LINKS.map(l => (
                <button key={l.id} onClick={() => scrollTo(l.id)} className="text-left text-sm font-medium text-[#8B8FA8] hover:text-white transition-colors">
                  {l.label}
                </button>
              ))}
              <button onClick={() => scrollTo("contact")} className="px-5 py-3 rounded-xl text-sm font-semibold text-white gradient-coral text-center mt-1">
                Request a Diagnostic
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* ── HERO ───────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 grid-pattern" />
        <div className="absolute inset-0 hero-mesh pointer-events-none" />

        {/* Floating orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-[#FF4D5A]/5 blur-3xl pointer-events-none float-1" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full bg-[#7C3AED]/5 blur-3xl pointer-events-none float-3" />

        {/* Floating tech badges */}
        {[
          { label: "Next.js", x: "8%", y: "22%", delay: 0 },
          { label: "TypeScript", x: "82%", y: "18%", delay: 0.5 },
          { label: "Kubernetes", x: "88%", y: "65%", delay: 1 },
          { label: "React Native", x: "5%", y: "70%", delay: 1.5 },
        ].map((badge, i) => (
          <motion.div
            key={badge.label}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 0.6, scale: 1 }}
            transition={{ delay: 1.5 + badge.delay, duration: 0.5, type: "spring" }}
            className="absolute hidden lg:flex items-center gap-2 glass rounded-full px-4 py-2 pointer-events-none"
            style={{ left: badge.x, top: badge.y, animation: `float ${6 + i}s ease-in-out infinite ${i * 0.8}s` }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D5A] pulse-dot" />
            <span className="text-xs font-medium text-[#8B8FA8]">{badge.label}</span>
          </motion.div>
        ))}

        <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-10 text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {/* Eyebrow */}
            <motion.div
              variants={fadeUp}
              custom={0}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-[#FF4D5A]/20 mb-10"
            >
              <span className="w-2 h-2 rounded-full bg-[#FF4D5A] pulse-dot" style={{ boxShadow: "0 0 6px rgba(255,77,90,0.8)" }} />
              <span className="text-xs font-semibold text-[#FF4D5A] tracking-[0.15em] uppercase">
                Elite Software Engineering · Asia Pacific
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              custom={0.1}
              className="font-display font-bold leading-[1.04] tracking-tight mb-8"
              style={{ fontSize: "clamp(2.8rem, 6.5vw, 5.5rem)" }}
            >
              <span className="block text-slate-fade">We build systems</span>
              <span className="block">that <span className="text-coral">scale,</span></span>
              <span className="block text-slate-fade">not features that</span>
              <motion.span
                className="block"
                style={{ color: "rgba(107,111,133,0.4)" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                merely ship.
              </motion.span>
            </motion.h1>

            {/* Sub */}
            <motion.p
              variants={fadeUp}
              custom={0.25}
              className="text-[#5B5F75] text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed mb-12"
            >
              CodeAsia engineers production-grade software for companies that cannot afford to fail.
              Precision-built, performance-obsessed, from Hanoi to the world.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              custom={0.4}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
            >
              <MagneticButton
                onClick={() => scrollTo("contact")}
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-white gradient-coral glow-coral text-base"
              >
                Start Your Diagnostic →
              </MagneticButton>
              <MagneticButton
                onClick={() => scrollTo("work")}
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-[#8B8FA8] hover:text-white glass hover:border-white/20 transition-all duration-200 text-base"
              >
                ▶ View Our Work
              </MagneticButton>
            </motion.div>

            {/* Logos */}
            <motion.div variants={fadeUp} custom={0.55}>
              <p className="text-xs text-[#2E3047] font-medium tracking-widest uppercase mb-6">Trusted by teams at</p>
              <div className="flex flex-wrap items-center justify-center gap-10 opacity-25">
                {["Shopify", "Grab", "Lazada", "Sea Group", "Gojek", "Carousell"].map(n => (
                  <span key={n} className="text-sm font-bold text-[#8B8FA8] tracking-wider">{n}</span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}>
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
              <path d="M12 5v14M5 12l7 7 7-7" stroke="#FF4D5A" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </motion.div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── STATS BANNER ───────────────────────────────────────────────────── */}
      <section className="py-16 bg-white/[0.015]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8"
          >
            {STATS.map((s, i) => (
              <motion.div key={s.label} variants={cardReveal} className="text-center">
                <div className="text-3xl lg:text-4xl font-display font-bold text-coral mb-1">
                  <AnimatedCounter target={s.value} />
                </div>
                <div className="text-xs text-[#3F4255] font-medium">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── SERVICES ───────────────────────────────────────────────────────── */}
      <section id="services" className="py-28 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
            <SectionLabel>Core Services</SectionLabel>
            <motion.h2 variants={fadeUp} className="font-display font-bold text-slate-fade leading-tight mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              What we build.<br />How we build it.
            </motion.h2>
            <motion.p variants={fadeUp} custom={0.1} className="text-[#5B5F75] text-base max-w-xl mb-14 leading-relaxed">
              Every engagement starts with understanding your constraints — not just your requirements.
              We design for production reality, not demo conditions.
            </motion.p>
          </motion.div>

          <LayoutGroup id="services-tabs">
            <div className="flex flex-wrap gap-2 mb-10">
              {SERVICES_DATA.map((s, i) => (
                <button
                  key={s.title}
                  onClick={() => setActiveServiceTab(i)}
                  className="relative px-5 py-2.5 rounded-xl text-sm font-medium glass transition-all duration-200"
                  style={{ color: activeServiceTab === i ? "#fff" : "#5B5F75" }}
                >
                  {activeServiceTab === i && (
                    <motion.div
                      layoutId="svc-tab"
                      className="absolute inset-0 rounded-xl gradient-coral"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{s.title}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeServiceTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="glass rounded-2xl p-8 lg:p-12"
            >
              <div className="grid lg:grid-cols-2 gap-10 items-start">
                <div>
                  <div className="text-4xl mb-5">{SERVICES_DATA[activeServiceTab].icon}</div>
                  <h3 className="font-display font-bold text-2xl text-white mb-4">{SERVICES_DATA[activeServiceTab].title}</h3>
                  <p className="text-[#6B6F85] leading-relaxed mb-6">{SERVICES_DATA[activeServiceTab].desc}</p>
                  <div className="flex items-start gap-3 p-4 rounded-xl" style={{ background: "rgba(255,77,90,0.07)", border: "1px solid rgba(255,77,90,0.15)" }}>
                    <span className="text-[#FF4D5A] text-lg mt-0.5">◆</span>
                    <p className="text-sm text-[#C8C9D5] font-medium leading-snug">{SERVICES_DATA[activeServiceTab].highlight}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-[#3F4255] font-semibold tracking-widest uppercase mb-5">Technology Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {SERVICES_DATA[activeServiceTab].tags.map(tag => (
                      <span key={tag} className="tag-pill">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6"
          >
            {SERVICES_DATA.map((s, i) => (
              <motion.button
                key={s.title}
                variants={cardReveal}
                onClick={() => setActiveServiceTab(i)}
                className={`text-left glass rounded-xl p-6 transition-all duration-300 group ${activeServiceTab === i ? "border-[#FF4D5A]/30" : ""}`}
              >
                <div className={`text-2xl mb-3 transition-all duration-300 ${activeServiceTab === i ? "text-[#FF4D5A]" : "text-[#3F4255] group-hover:text-[#8B8FA8]"}`}>{s.icon}</div>
                <h4 className="text-sm font-semibold text-[#C8C9D5] group-hover:text-white transition-colors">{s.title}</h4>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── CASE STUDIES ───────────────────────────────────────────────────── */}
      <section id="work" className="py-28 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
            <SectionLabel>Case Studies</SectionLabel>
            <motion.h2 variants={fadeUp} className="font-display font-bold text-slate-fade leading-tight mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Work that ships.<br />And keeps shipping.
            </motion.h2>
          </motion.div>

          {/* Filter */}
          <LayoutGroup id="proj-filter">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap gap-2 mt-10 mb-10"
            >
              {FILTER_CATS.map(cat => (
                <button
                  key={cat}
                  onClick={() => setProjectFilter(cat)}
                  className="relative px-5 py-2.5 rounded-full text-sm font-medium glass transition-colors duration-150"
                  style={{ color: projectFilter === cat ? "#fff" : "#5B5F75" }}
                >
                  {projectFilter === cat && (
                    <motion.div
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-full gradient-coral"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              ))}
            </motion.div>
          </LayoutGroup>

          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map(p => (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.88 }}
                  transition={{ type: "spring", stiffness: 180, damping: 22 }}
                  className="group glass rounded-2xl p-7 flex flex-col gap-5 hover:border-white/15 transition-all duration-300 cursor-pointer overflow-hidden relative"
                >
                  {/* Color accent bar */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl" style={{ background: `linear-gradient(90deg, ${p.color}, transparent)` }} />

                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-block text-[11px] font-semibold tracking-widest uppercase mb-3 px-3 py-1 rounded-full" style={{ background: `${p.color}18`, color: p.color, border: `1px solid ${p.color}30` }}>
                        {p.category}
                      </span>
                      <h3 className="font-display font-semibold text-lg text-white leading-snug">{p.title}</h3>
                    </div>
                  </div>

                  <p className="text-[#5B5F75] text-sm leading-relaxed flex-1">{p.description}</p>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {p.stack.map(t => <span key={t} className="tag-pill">{t}</span>)}
                    </div>
                    <div className="flex items-center gap-2 pt-4 border-t border-white/[0.05]">
                      <span className="w-1.5 h-1.5 rounded-full pulse-dot" style={{ background: p.color, boxShadow: `0 0 5px ${p.color}` }} />
                      <span className="text-xs font-medium" style={{ color: p.color }}>{p.metrics}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── SCOPE CALCULATOR ───────────────────────────────────────────────── */}
      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(124,58,237,0.06) 0%, transparent 70%)" }} />
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
            <SectionLabel>Scope Calculator</SectionLabel>
            <motion.h2 variants={fadeUp} className="font-display font-bold text-slate-fade leading-tight mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Get a ballpark estimate<br />in 30 seconds.
            </motion.h2>
            <motion.p variants={fadeUp} custom={0.1} className="text-[#5B5F75] mb-14 max-w-xl leading-relaxed">
              Not a binding quote — a calibration tool. Real scoping happens in the diagnostic.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 80, damping: 20 }}
            className="glass rounded-3xl p-8 lg:p-12"
          >
            <div className="grid lg:grid-cols-3 gap-10">
              {/* Platform */}
              <div>
                <p className="text-xs font-semibold text-[#6B6F85] tracking-widest uppercase mb-4">Platform</p>
                <div className="flex flex-col gap-2">
                  {(["Web", "Mobile", "Both"] as const).map(opt => (
                    <button key={opt} onClick={() => setCalcPlatform(opt)} className={`calc-btn text-left ${calcPlatform === opt ? "selected" : ""}`}>
                      {opt === "Web" ? "🌐 Web Application" : opt === "Mobile" ? "📱 Mobile App" : "⊕ Web + Mobile"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Screens */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xs font-semibold text-[#6B6F85] tracking-widest uppercase">Screens / Views</p>
                  <span className="font-display font-bold text-xl text-coral">{calcScreens}</span>
                </div>
                <input type="range" min={5} max={60} step={1} value={calcScreens} onChange={e => setCalcScreens(Number(e.target.value))} />
                <div className="flex justify-between mt-2 text-xs text-[#3F4255]">
                  <span>5 (MVP)</span><span>30 (Mid)</span><span>60 (Full)</span>
                </div>
                <div className="mt-6">
                  <p className="text-xs font-semibold text-[#6B6F85] tracking-widest uppercase mb-3">Delivery Speed</p>
                  <div className="flex gap-2">
                    {(["Standard", "Express"] as const).map(opt => (
                      <button key={opt} onClick={() => setCalcSpeed(opt)} className={`calc-btn flex-1 text-center ${calcSpeed === opt ? "selected" : ""}`}>
                        {opt === "Express" ? "⚡ Express" : "⏱ Standard"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Estimate output */}
              <div className="lg:border-l border-white/[0.06] lg:pl-10 flex flex-col justify-center">
                <p className="text-xs font-semibold text-[#3F4255] tracking-widest uppercase mb-6">Estimated Ballpark</p>
                <motion.div
                  key={`${calcPlatform}-${calcScreens}-${calcSpeed}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="mb-6">
                    <p className="text-xs text-[#3F4255] mb-1">Timeline</p>
                    <p className="font-display font-bold text-4xl text-coral">{est.weeks} <span className="text-xl text-[#6B6F85]">weeks</span></p>
                  </div>
                  <div className="mb-8">
                    <p className="text-xs text-[#3F4255] mb-1">Investment Range</p>
                    <p className="font-display font-bold text-2xl text-white">
                      ${est.minCost.toLocaleString()}k – ${est.maxCost.toLocaleString()}k
                    </p>
                  </div>
                  <p className="text-xs text-[#3F4255] leading-relaxed mb-6">
                    {calcSpeed === "Express" ? "Express uses dedicated sprint teams. Higher throughput, same quality bar." : "Standard delivery with 2-week sprints and full documentation."}
                  </p>
                  <button onClick={() => scrollTo("contact")} className="w-full py-3 rounded-xl text-sm font-semibold text-white gradient-coral">
                    Get a real estimate →
                  </button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── PROCESS ────────────────────────────────────────────────────────── */}
      <section id="process" className="py-28 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
            <SectionLabel>Methodology</SectionLabel>
            <motion.h2 variants={fadeUp} className="font-display font-bold text-slate-fade leading-tight mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              From zero to production.<br />No theatre.
            </motion.h2>
            <motion.p variants={fadeUp} custom={0.1} className="text-[#5B5F75] max-w-xl mb-16 leading-relaxed">
              A process designed around one outcome: software that works in the real world, not just in sprint reviews.
            </motion.p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-5">
            {[
              { phase: "01", title: "Discovery & Diagnostic", desc: "We audit your architecture, roadmap, and constraints in a structured 3-day engagement. You leave with a full technical brief — not a sales deck.", dur: "3 days", color: "#FF4D5A" },
              { phase: "02", title: "Architecture & Design", desc: "System design, data modelling, API contracts, and interactive prototypes. Every decision is documented and justified before a line of code is written.", dur: "1–2 weeks", color: "#7C3AED" },
              { phase: "03", title: "Agile Sprint Delivery", desc: "2-week sprints with daily standups, weekly demos, and full transparency. Scope is protected; blockers are surfaced within 24 hours.", dur: "Continuous", color: "#0EA5E9" },
              { phase: "04", title: "Deployment & Handover", desc: "Blue-green deploys, automated rollback, runbooks, and a post-launch SRE window. We don't disappear after go-live.", dur: "Ongoing", color: "#10B981" },
            ].map((step, i) => (
              <motion.div
                key={step.phase}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ type: "spring", stiffness: 90, damping: 20, delay: i * 0.1 }}
                className="glass rounded-2xl p-8 group hover:border-white/15 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-[1.5px]" style={{ background: `linear-gradient(90deg, ${step.color}, transparent)` }} />
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center font-display font-bold text-white text-sm flex-shrink-0" style={{ background: `linear-gradient(135deg, ${step.color}, ${step.color}aa)` }}>
                    {step.phase}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-3 gap-3 flex-wrap">
                      <h3 className="font-display font-semibold text-lg text-white">{step.title}</h3>
                      <span className="text-xs font-medium text-[#3F4255] px-3 py-1 rounded-full glass flex-shrink-0">{step.dur}</span>
                    </div>
                    <p className="text-[#5B5F75] text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── TECH STACK MATRIX ──────────────────────────────────────────────── */}
      <section id="stack" className="py-28 scroll-mt-20 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 50% 60% at 70% 50%, rgba(255,77,90,0.05) 0%, transparent 60%)" }} />
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
            <SectionLabel>Technical Stack</SectionLabel>
            <motion.h2 variants={fadeUp} className="font-display font-bold text-slate-fade leading-tight mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Every tool chosen<br />for a specific reason.
            </motion.h2>
            <motion.p variants={fadeUp} custom={0.1} className="text-[#5B5F75] max-w-xl mb-14 leading-relaxed">
              Click any technology to understand exactly why we use it — and why it matters for your project.
            </motion.p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-3"
            >
              {TECH_STACK.map((tech, i) => (
                <motion.div
                  key={tech.name}
                  variants={cardReveal}
                  onClick={() => setActiveTech(activeTech?.name === tech.name ? null : tech)}
                  className={`tech-card glass rounded-xl p-5 flex flex-col items-center gap-3 cursor-pointer ${activeTech?.name === tech.name ? "active" : ""}`}
                >
                  <span className="text-2xl font-mono font-bold text-[#FF4D5A]">{tech.icon}</span>
                  <span className="text-xs font-semibold text-[#8B8FA8] text-center">{tech.name}</span>
                  <span className="text-[10px] text-[#3F4255] font-medium">{tech.category}</span>
                </motion.div>
              ))}
            </motion.div>

            <div className="lg:sticky lg:top-28">
              <AnimatePresence mode="wait">
                {activeTech ? (
                  <motion.div
                    key={activeTech.name}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="glass rounded-2xl p-8"
                  >
                    <div className="flex items-center gap-4 mb-6">
                      <span className="text-4xl font-mono font-bold text-[#FF4D5A]">{activeTech.icon}</span>
                      <div>
                        <h3 className="font-display font-bold text-xl text-white">{activeTech.name}</h3>
                        <span className="text-xs text-[#3F4255] font-medium">{activeTech.category}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-[#FF4D5A] font-bold text-lg mt-0.5">◆</span>
                      <p className="text-[#8B8FA8] leading-relaxed">{activeTech.why}</p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="glass rounded-2xl p-8 flex flex-col items-center justify-center gap-4 min-h-[200px] text-center"
                  >
                    <span className="text-4xl opacity-20">◈</span>
                    <p className="text-[#3F4255] text-sm">Select a technology to learn why we chose it for your project.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── TESTIMONIALS ───────────────────────────────────────────────────── */}
      <section className="py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
            <SectionLabel>Client Testimonials</SectionLabel>
            <motion.h2 variants={fadeUp} className="font-display font-bold text-slate-fade leading-tight mb-16" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              What clients say<br />after shipping.
            </motion.h2>
          </motion.div>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={testimIdx}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ type: "spring", stiffness: 120, damping: 25 }}
                className="glass rounded-3xl p-8 lg:p-12 max-w-3xl mx-auto"
              >
                <div className="flex gap-1 mb-6">
                  {Array(TESTIMONIALS[testimIdx].rating).fill(0).map((_, i) => (
                    <svg key={i} viewBox="0 0 16 16" className="w-4 h-4 rating-star" fill="currentColor">
                      <path d="M8 1l1.9 3.8 4.2.6-3 2.9.7 4.2L8 10.5l-3.8 2 .7-4.2-3-2.9 4.2-.6z"/>
                    </svg>
                  ))}
                </div>
                <blockquote className="text-[#C8C9D5] text-lg leading-relaxed mb-8 font-light">
                  "{TESTIMONIALS[testimIdx].text}"
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full gradient-coral flex items-center justify-center font-display font-bold text-white text-sm flex-shrink-0">
                    {TESTIMONIALS[testimIdx].avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-white">{TESTIMONIALS[testimIdx].name}</p>
                    <p className="text-sm text-[#5B5F75]">{TESTIMONIALS[testimIdx].role}, {TESTIMONIALS[testimIdx].company}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-center gap-3 mt-8">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setTestimIdx(i)}
                  className="transition-all duration-300 rounded-full"
                  style={{
                    width: i === testimIdx ? 24 : 8,
                    height: 8,
                    background: i === testimIdx ? "linear-gradient(135deg,#FF4D5A,#FF8C60)" : "rgba(255,255,255,0.15)",
                  }}
                />
              ))}
            </div>

            <div className="flex justify-center gap-3 mt-5">
              <button onClick={() => setTestimIdx(i => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)} className="w-10 h-10 rounded-full glass flex items-center justify-center text-[#8B8FA8] hover:text-white transition-colors">
                ←
              </button>
              <button onClick={() => setTestimIdx(i => (i + 1) % TESTIMONIALS.length)} className="w-10 h-10 rounded-full glass flex items-center justify-center text-[#8B8FA8] hover:text-white transition-colors">
                →
              </button>
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── ABOUT ──────────────────────────────────────────────────────────── */}
      <section id="about" className="py-28 scroll-mt-20 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 50% 60% at 30% 50%, rgba(124,58,237,0.06) 0%, transparent 60%)" }} />
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ type: "spring", stiffness: 80, damping: 20 }}
            >
              <SectionLabel>Who We Are</SectionLabel>
              <h2 className="font-display font-bold text-slate-fade leading-tight mb-6" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}>
                Engineering excellence,<br />built from Southeast Asia.
              </h2>
              <div className="space-y-5 text-[#5B5F75] leading-relaxed mb-10">
                <p>CodeAsia was founded on a single conviction: the best engineering talent in the world is not concentrated in Silicon Valley. We built our team across Vietnam, Singapore, and the Philippines — and we deliver at the level of a Tier-1 engineering org.</p>
                <p>We don't do discovery theatre. We don't produce roadmaps that never ship. We embed with your team, learn your constraints, and deliver production-ready software your ops team will thank you for two years from now.</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Founded", value: "2019" },
                  { label: "Team Size", value: "85+ Engineers" },
                  { label: "Offices", value: "HAN · SG · MNL" },
                  { label: "Focus", value: "Scale-Up Eng." },
                ].map(item => (
                  <div key={item.label} className="glass rounded-xl p-5">
                    <p className="text-xs text-[#2E3047] font-medium mb-1">{item.label}</p>
                    <p className="text-sm font-semibold text-[#C8C9D5]">{item.value}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ type: "spring", stiffness: 80, damping: 20, delay: 0.15 }}
              className="flex items-center justify-center"
            >
              <div className="relative w-80 h-80">
                {/* Orbiting ring */}
                <div className="absolute inset-0 rounded-full border border-[#FF4D5A]/10" />
                <div className="absolute inset-6 rounded-full border border-[#7C3AED]/10" />
                {/* Center */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="glass rounded-3xl p-8 flex flex-col items-center gap-4">
                    <CodeAsiaLogo size={80} animate />
                    <div className="text-center">
                      <p className="font-display font-bold text-xl text-white">Code<span className="text-coral">Asia</span></p>
                      <p className="text-xs text-[#3F4255] mt-1 tracking-widest uppercase">Engineering Excellence</p>
                    </div>
                  </motion.div>
                </div>
                {/* Orbiting dots */}
                {[0, 60, 120, 180, 240, 300].map((deg, i) => (
                  <motion.div
                    key={i}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20 + i * 3, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 flex items-start justify-center"
                    style={{ transformOrigin: "center center" }}
                  >
                    <div className="w-2 h-2 rounded-full mt-1" style={{ background: i % 2 === 0 ? "#FF4D5A" : "#7C3AED", opacity: 0.6 + i * 0.05, boxShadow: i % 2 === 0 ? "0 0 6px #FF4D5A" : "0 0 6px #7C3AED" }} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── FAQ ────────────────────────────────────────────────────────────── */}
      <section className="py-28">
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="text-center mb-16">
            <SectionLabel>FAQ</SectionLabel>
            <motion.h2 variants={fadeUp} className="font-display font-bold text-slate-fade leading-tight" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Questions we get asked<br />before every engagement.
            </motion.h2>
          </motion.div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.06, type: "spring", stiffness: 100, damping: 20 }}
              >
                <div
                  className={`glass rounded-2xl overflow-hidden transition-all duration-300 ${openFaq === i ? "border-[#FF4D5A]/25" : ""}`}
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between gap-4 p-6 text-left"
                  >
                    <span className="font-medium text-[#C8C9D5] text-sm lg:text-base leading-snug">{item.q}</span>
                    <motion.span
                      animate={{ rotate: openFaq === i ? 45 : 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[#FF4D5A] font-bold text-lg"
                      style={{ background: "rgba(255,77,90,0.1)" }}
                    >
                      +
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.04, 0.62, 0.23, 0.98] }}
                        className="accordion-content"
                      >
                        <div className="px-6 pb-6 pt-0">
                          <div className="border-t border-white/[0.05] pt-4">
                            <p className="text-[#5B5F75] text-sm leading-relaxed">{item.a}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── CONTACT ────────────────────────────────────────────────────────── */}
      <section id="contact" className="py-28 scroll-mt-20 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(255,77,90,0.06) 0%, transparent 70%)" }} />
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ type: "spring", stiffness: 80, damping: 20 }}
            >
              <SectionLabel>Get in Touch</SectionLabel>
              <h2 className="font-display font-bold text-slate-fade leading-tight mb-6" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}>
                Tell us what<br />you're building.
              </h2>
              <p className="text-[#5B5F75] leading-relaxed mb-10">
                We run a structured 3-day technical diagnostic for every new engagement. If we're a fit, you'll walk away with a full architecture brief and delivery plan — regardless of whether we work together.
              </p>
              <div className="space-y-5">
                {[
                  { icon: "✉", text: "hello@codeasia.io" },
                  { icon: "📍", text: "Hanoi · Singapore · Manila" },
                  { icon: "⏱", text: "Response within 4 business hours" },
                  { icon: "🔒", text: "All NDAs signed before diagnostic begins" },
                ].map(item => (
                  <div key={item.text} className="flex items-center gap-4">
                    <span className="text-xl w-8 flex-shrink-0">{item.icon}</span>
                    <span className="text-[#6B6F85] text-sm">{item.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ type: "spring", stiffness: 80, damping: 20, delay: 0.15 }}
            >
              <AnimatePresence mode="wait">
                {submitState === "success" ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass rounded-2xl p-12 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
                      className="w-16 h-16 rounded-full gradient-coral mx-auto flex items-center justify-center mb-6 glow-coral"
                    >
                      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none">
                        <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </motion.div>
                    <h3 className="font-display font-bold text-2xl text-white mb-3">Diagnostic request sent.</h3>
                    <p className="text-[#5B5F75] text-sm leading-relaxed max-w-sm mx-auto">
                      We'll review your brief and reach out within 4 business hours with next steps.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div key="form" className="glass rounded-2xl p-8 lg:p-10">
                    <h3 className="font-display font-semibold text-xl text-white mb-8">Request a Technical Diagnostic</h3>
                    <div className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-medium text-[#6B6F85] mb-2">Name <span className="text-[#FF4D5A]">*</span></label>
                          <input type="text" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Jane Smith" className={`input-f ${formErrors.name ? "err" : ""}`} />
                          {formErrors.name && <p className="text-xs text-[#FF4D5A] mt-1.5">{formErrors.name}</p>}
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#6B6F85] mb-2">Work Email <span className="text-[#FF4D5A]">*</span></label>
                          <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="jane@company.com" className={`input-f ${formErrors.email ? "err" : ""}`} />
                          {formErrors.email && <p className="text-xs text-[#FF4D5A] mt-1.5">{formErrors.email}</p>}
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#6B6F85] mb-2">Company</label>
                        <input type="text" value={form.company} onChange={e => setForm(f => ({ ...f, company: e.target.value }))} placeholder="Acme Inc." className="input-f" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#6B6F85] mb-3">Budget Range</label>
                        <div className="flex flex-wrap gap-2">
                          {["Under $25k", "$25k–$75k", "$75k–$200k", "$200k+", "Retainer"].map(opt => (
                            <button key={opt} onClick={() => setForm(f => ({ ...f, budget: f.budget === opt ? "" : opt }))}
                              className={`calc-btn ${form.budget === opt ? "selected" : ""}`}
                            >{opt}</button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#6B6F85] mb-2">Project Brief <span className="text-[#FF4D5A]">*</span></label>
                        <textarea value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} placeholder="Describe your project, current stack, key challenges, and timeline..." rows={4} className={`input-f resize-none ${formErrors.message ? "err" : ""}`} />
                        {formErrors.message && <p className="text-xs text-[#FF4D5A] mt-1.5">{formErrors.message}</p>}
                      </div>
                      <MagneticButton
                        onClick={handleSubmit}
                        disabled={submitState === "loading"}
                        className="w-full py-4 rounded-xl font-semibold text-white gradient-coral glow-coral flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {submitState === "loading" ? (
                          <>
                            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
                            Sending your brief…
                          </>
                        ) : (
                          <>Submit Diagnostic Request →</>
                        )}
                      </MagneticButton>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── FOOTER ─────────────────────────────────────────────────────────── */}
      <footer className="pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mb-16">
            <div className="col-span-2 lg:col-span-2">
              <div className="flex items-center gap-3 mb-5">
                <CodeAsiaLogo size={32} />
                <span className="font-display font-bold text-lg text-white">Code<span className="text-coral">Asia</span></span>
              </div>
              <p className="text-[#2E3047] text-sm leading-relaxed max-w-xs mb-6">
                Elite software engineering from Southeast Asia. Built to scale, built to last.
              </p>
              <div className="flex items-center gap-4">
                {["GitHub", "LinkedIn", "X / Twitter"].map(s => (
                  <a key={s} href="#" className="text-xs text-[#2E3047] hover:text-[#FF4D5A] transition-colors font-medium">{s}</a>
                ))}
              </div>
            </div>

            {[
              { heading: "Services", items: ["Custom Software", "Cloud & DevOps", "Product Design", "Team Augmentation"] },
              { heading: "Company", items: ["About", "Process", "Careers", "Blog"] },
              { heading: "Resources", items: ["Case Studies", "Engineering Blog", "Open Source", "Privacy Policy"] },
            ].map(col => (
              <div key={col.heading}>
                <p className="text-xs font-semibold text-[#6B6F85] tracking-widest uppercase mb-5">{col.heading}</p>
                <ul className="space-y-3">
                  {col.items.map(item => (
                    <li key={item}>
                      <a href="#" className="text-sm text-[#2E3047] hover:text-white transition-colors">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t border-white/[0.04] gap-4">
            <p className="text-xs text-[#1E2030]">© {new Date().getFullYear()} CodeAsia Technology Ltd. All rights reserved.</p>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" style={{ boxShadow: "0 0 5px rgba(52,211,153,0.7)" }} />
              <span className="text-xs text-[#1E2030]">All systems operational</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
