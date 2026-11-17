"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  GraduationCap,
  ArrowRight,
  Play,
  LogIn,
  Lock,
  Beaker,
  TrendingUp,
  Sparkles,
  ClipboardList,
  StickyNote,
  BarChart3,
  Calculator,
  Phone,
  MapPin,
  FlaskConical,
  Zap,
} from "lucide-react";

export default function Home() {
  const router = useRouter();
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleLocked = (subjectName: string) => {
    setToastMessage(
      `${subjectName} requires student enrollment. Chemistry is currently available as the public demo!`
    );
    setTimeout(() => setToastMessage(null), 4000);
  };

  const scrollToSubjects = () => {
    const el = document.getElementById("subjects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleLogin = () => {
    router.push("/login");
  };

  const subjects = [
    {
      id: "chemistry",
      name: "Chemistry",
      badge: "Class 12 CBSE",
      track: "Physical & Organic Chemistry",
      description:
        "Master physical, inorganic, and organic chemistry concepts through interactive 3D simulations, reaction visualizers, and step-by-step NCERT formula solvers.",
      icon: FlaskConical,
      accentBar: "bg-[#C0222E]",
      iconBg: "bg-rose-50 text-[#C0222E] border-rose-100",
      status: "ACTIVE",
      statusLabel: "Free Public Demo",
      route: "/chemistry",
      features: [
        "Interactive Formula Solvers & Calculators",
        "Dynamic Scientific Reaction Graphs",
        "Particle & Molecular 3D Simulations",
        "NCERT Topic-wise Practice & Instant Solvers",
      ],
    },
    {
      id: "physics",
      name: "Physics",
      badge: "Class 12 CBSE",
      track: "Electromagnetism & Modern Physics",
      description:
        "Understand electromagnetic fields, wave optics, and modern physics through intuitive interactive sandboxes, verified derivations, and numerical practice.",
      icon: Zap,
      accentBar: "bg-blue-600",
      iconBg: "bg-blue-50 text-blue-600 border-blue-100",
      status: "COMING_SOON",
      statusLabel: "Enrolled Only",
      route: null,
      features: [
        "Electromagnetism & Field Visualizers",
        "Wave Optics & Ray Tracing Sandbox",
        "Interactive AC & DC Circuit Analysis",
        "Numerical Derivations & Test Series",
      ],
    },
    {
      id: "mathematics",
      name: "Mathematics",
      badge: "Class 12 CBSE",
      track: "Calculus & 3D Geometry",
      description:
        "Visualize calculus, vectors, 3D coordinate geometry, and matrices with real-time dynamic graphers and step-by-step NCERT problem solving.",
      icon: Calculator,
      accentBar: "bg-teal-600",
      iconBg: "bg-teal-50 text-teal-600 border-teal-100",
      status: "COMING_SOON",
      statusLabel: "Enrolled Only",
      route: null,
      features: [
        "Interactive 3D Geometry Coordinate Engine",
        "Dynamic Calculus Curve & Derivative Grapher",
        "Matrix, Determinant & Vector Solvers",
        "NCERT Exam Derivations & Step-by-Step Proofs",
      ],
    },
  ];

  const features = [
    {
      icon: Beaker,
      label: "Interactive Formulas",
      desc: "Drag sliders to see formulas compute variables and outputs in real time.",
    },
    {
      icon: TrendingUp,
      label: "Live Graphs & Visualizations",
      desc: "Dynamic curves and coordinates that update dynamically with parameter changes.",
    },
    {
      icon: Sparkles,
      label: "Interactive STEM Simulations",
      desc: "Particle physics, molecular structures, and mathematical 3D geometry sandboxes.",
    },
    {
      icon: ClipboardList,
      label: "NCERT Practice Quizzes",
      desc: "Curated CBSE Class 12 MCQs and numericals with instant step-by-step feedback.",
    },
    {
      icon: StickyNote,
      label: "Smart Notes & Bookmarks",
      desc: "Structured chapter summaries, key definitions, and formula sheets for rapid revision.",
    },
    {
      icon: BarChart3,
      label: "Mastery & Progress Tracking",
      desc: "Real-time chapter mastery metrics, topic completion bars, and performance stats.",
    },
    {
      icon: Calculator,
      label: "Step-by-Step Derivations",
      desc: "Complete mathematical and chemical arithmetic derivations for all textbook problems.",
    },
  ];

  const howItWorks = [
    {
      step: "01",
      label: "Pick Your Subject",
      desc: "Choose between Chemistry, Physics, or Mathematics based on your study plan.",
    },
    {
      step: "02",
      label: "Select a Lesson",
      desc: "Navigate to any Class 12 chapter with focused topic breakdowns and interactive modules.",
    },
    {
      step: "03",
      label: "Study Interactively",
      desc: "Tweak parameters, run particle simulations, observe live graphs, and read revision notes.",
    },
    {
      step: "04",
      label: "Practice & Master",
      desc: "Solve topic-wise NCERT questions with instant validation and track your progress to 100%.",
    },
  ];

  const branches = [
    { city: "PERAMBUR", address: "MPM Street", phone: "9884234949" },
    { city: "KODUNGAIYUR", address: "near Pandiyan Theatre", phone: "9790924949" },
    { city: "AGARAM, JN.", address: "Agaram Junction", phone: "7845977500" },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased flex flex-col">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 max-w-md bg-slate-900 text-white px-5 py-4 rounded-2xl shadow-2xl border border-slate-700 flex items-start gap-3 transition-all duration-300">
          <div className="w-2 h-2 rounded-full bg-amber-400 mt-1.5 flex-shrink-0 animate-ping" />
          <div className="text-xs leading-relaxed font-medium">{toastMessage}</div>
        </div>
      )}

      {/* Header / Navbar (Logo & Login Only) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center transition-opacity hover:opacity-90 py-1"
            aria-label="EDUiDEAL Academy"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/eduideal-logo-BUtjWTvV.png"
              alt="EDUiDEAL Academy"
              className="h-8 sm:h-9 md:h-10 w-auto object-contain block"
            />
          </Link>

          <button
            onClick={handleLogin}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-[#C0222E] hover:bg-[#a61a24] transition-colors active:scale-95 cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            <span>Login</span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white border-b border-[#E5E5E5]">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(218,67,76,0.03) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(218,67,76,0.03) 1px, transparent 1px)`,
            backgroundSize: "36px 36px",
          }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-16 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold mb-6 border"
                style={{
                  background: "var(--brand-tint)",
                  color: "var(--brand)",
                  borderColor: "var(--brand-border)",
                }}
              >
                <GraduationCap className="w-4 h-4" />
                <span>EDUiDEAL ACADEMY • CLASS 12 CBSE</span>
              </div>

              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black text-black tracking-tight leading-[1.08] mb-4">
                Welcome to{" "}
                <span style={{ color: "var(--brand)" }}>Eduideal </span>
                Academy's
              </h1>

              <p className="font-heading text-xl sm:text-2xl font-extrabold text-black tracking-tight mb-4">
                Digitalized Learning World
              </p>

              <p className="text-base sm:text-lg text-[#555555] leading-relaxed mb-8 max-w-xl">
                Explore interactive concepts, visual learning, formulas, notes,
                and practice questions designed for CBSE Class 12.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={scrollToSubjects}
                  className="flex items-center gap-2 px-7 py-3.5 rounded-xl text-base font-bold text-white bg-[#C0222E] hover:bg-[#a61a24] transition-colors active:scale-95 cursor-pointer"
                >
                  <span>Choose Your Subject</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <button
                  onClick={scrollToSubjects}
                  className="flex items-center gap-2 px-6 py-3.5 rounded-xl text-base font-bold text-black bg-[#FAFAFA] hover:bg-slate-100 border border-[#E5E5E5] transition-all cursor-pointer"
                >
                  <Play className="w-4 h-4 text-[#C0222E] fill-[#C0222E]" />
                  <span>Try Demo</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-6 mt-10 pt-6 border-t border-[#E5E5E5] text-xs sm:text-sm text-[#555555] font-medium">
                <div className="flex items-center gap-1.5">
                  <div
                    className="w-4 h-4 rounded-full flex items-center justify-center"
                    style={{ background: "var(--brand-tint)" }}
                  >
                    <span
                      style={{
                        color: "var(--brand)",
                        fontSize: 9,
                        fontWeight: 800,
                      }}
                    >
                      ✓
                    </span>
                  </div>
                  <span>NCERT Aligned</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <div
                    className="w-4 h-4 rounded-full flex items-center justify-center"
                    style={{ background: "var(--brand-tint)" }}
                  >
                    <span
                      style={{
                        color: "var(--brand)",
                        fontSize: 9,
                        fontWeight: 800,
                      }}
                    >
                      ✓
                    </span>
                  </div>
                  <span>Interactive STEM Simulations</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <div
                    className="w-4 h-4 rounded-full flex items-center justify-center"
                    style={{ background: "var(--brand-tint)" }}
                  >
                    <span
                      style={{
                        color: "var(--brand)",
                        fontSize: 9,
                        fontWeight: 800,
                      }}
                    >
                      ✓
                    </span>
                  </div>
                  <span>CBSE 2026 Batch Ready</span>
                </div>
              </div>
            </div>

            {/* Right Graphic */}
            <div className="lg:col-span-5 flex items-center justify-center lg:justify-end relative">
              <div
                className="absolute w-72 h-72 rounded-full pointer-events-none opacity-50 blur-3xl -z-0"
                style={{
                  background:
                    "radial-gradient(circle, rgba(218, 67, 76, 0.15) 0%, rgba(218, 67, 76, 0.05) 60%, transparent 80%)",
                }}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/hero-students-BSlBorLM.png"
                alt="Learnova CBSE Class 12 Students"
                className="relative z-10 w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[460px] h-auto object-contain select-none transition-transform duration-300 hover:scale-[1.02]"
                style={{
                  filter: "drop-shadow(0 15px 25px rgba(218, 67, 76, 0.12))",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Subjects Section */}
      <section
        id="subjects"
        className="py-16 sm:py-24 bg-white border-b border-[#E5E5E5]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-neutral-100 text-neutral-700 border border-neutral-200/80 mb-3.5">
              <Sparkles className="w-3.5 h-3.5 text-[#C0222E]" />
              <span>CBSE Class 12 Curriculum</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-black tracking-tight mb-3">
              Choose Your Subject
            </h2>
            <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
              Structured learning tracks with interactive STEM simulations, formula solvers, and NCERT practice.{" "}
              <strong className="text-neutral-900 font-semibold">Chemistry</strong> is fully unlocked for free demo access.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {subjects.map((subj) => {
              const Icon = subj.icon;
              const isChemistry = subj.id === "chemistry";

              const handleClick = () => {
                if (isChemistry) {
                  router.push("/chemistry");
                } else {
                  handleLocked(subj.name);
                }
              };

              return (
                <div
                  key={subj.id}
                  onClick={handleClick}
                  className={`group relative flex flex-col justify-between rounded-2xl p-7 transition-all duration-300 border bg-white cursor-pointer overflow-hidden ${
                    isChemistry
                      ? "border-neutral-200 hover:border-neutral-300 shadow-xs hover:shadow-xl hover:-translate-y-1 ring-1 ring-black/[0.04]"
                      : "border-neutral-200 hover:border-neutral-300 shadow-xs hover:shadow-md hover:-translate-y-0.5"
                  }`}
                >
                  {/* Subject Color Accent Top Border */}
                  <div className={`absolute top-0 left-0 right-0 h-1 ${subj.accentBar}`} />

                  <div>
                    {/* Header: Icon + Clean Status Pill */}
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-transform duration-200 group-hover:scale-105 ${subj.iconBg}`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>

                      {isChemistry ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-2xs">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span>{subj.statusLabel}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-neutral-100 text-neutral-600 border border-neutral-200">
                          <Lock className="w-3 h-3 text-neutral-400" />
                          <span>{subj.statusLabel}</span>
                        </span>
                      )}
                    </div>

                    {/* Subject Title & Class Name */}
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-heading text-2xl font-bold text-neutral-900 tracking-tight group-hover:text-[#C0222E] transition-colors">
                        {subj.name}
                      </h3>
                      <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                        Class 12
                      </span>
                    </div>

                    {/* Common Subject Overview (2-3 lines) */}
                    <p className="text-sm text-black leading-relaxed font-normal mb-6">
                      {subj.description}
                    </p>
                  </div>

                  {/* Card Bottom CTA */}
                  <div className="pt-2">
                    {isChemistry ? (
                      <div
                        className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm text-white transition-all duration-200 shadow-xs group-hover:shadow-md active:scale-[0.99]"
                        style={{
                          background: "var(--brand)",
                        }}
                      >
                        <span>Start Learning Chemistry</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    ) : (
                      <div className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-xs sm:text-sm text-neutral-700 bg-neutral-100 hover:bg-neutral-200/80 border border-neutral-200/80 transition-colors">
                        <Lock className="w-3.5 h-3.5 text-neutral-400" />
                        <span>Requires Student Enrollment</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section (Dark Mode) */}
      <section
        id="how"
        className="py-16 sm:py-24 bg-slate-950 text-white border-b border-slate-800 relative overflow-hidden"
      >
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 0%, rgba(192, 34, 46, 0.25), transparent 70%)`,
          }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-heading text-3xl font-black text-white tracking-tight mb-3">
              How It Works
            </h2>
            <p className="text-slate-400 text-sm">
              A structured 4-step learning path to master CBSE Class 12 concepts.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((step) => (
              <div
                key={step.step}
                className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm relative transition-all duration-300 hover:border-slate-700 hover:-translate-y-1"
              >
                <span
                  className="font-heading text-3xl font-black block mb-3 tabular-nums tracking-tight"
                  style={{ color: "var(--brand)" }}
                >
                  {step.step}
                </span>
                <h3 className="font-heading text-base font-bold text-white mb-2 tracking-tight">
                  {step.label}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="branches" className="border-t border-[#E5E5E5] bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/eduideal-logo-BUtjWTvV.png"
                  alt="EDUiDEAL Academy"
                  className="h-8 w-auto object-contain"
                />
              </div>
              <p className="text-xs text-[#555555] leading-relaxed max-w-sm">
                Explore interactive concepts, visual learning, formulas, notes,
                and practice questions designed for CBSE Class 12 students.
                Powered by EDUiDEAL Academy.
              </p>
            </div>

            <div className="md:col-span-2">
              <h4 className="font-bold text-xs font-heading text-black uppercase tracking-wider mb-4">
                Branch Campuses
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {branches.map((b) => (
                  <div
                    key={b.city}
                    className="p-3.5 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5]"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold text-black">
                      <MapPin className="w-3.5 h-3.5 text-[#C0222E]" />
                      <span>{b.city}</span>
                    </div>
                    <div className="text-[11px] text-[#555555] mt-1">
                      {b.address}
                    </div>
                    <div className="text-[11px] font-semibold text-[#C0222E] mt-1">
                      {b.phone}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#555555]">
            <span>
              &copy; Eduideal Academy. All rights reserved.
            </span>
            <div className="flex items-center gap-4">
              <Link href="/login" className="hover:text-[#C0222E] transition-colors">
                Portal Login
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
