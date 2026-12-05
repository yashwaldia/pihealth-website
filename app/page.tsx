'use client';

import {
  Heart,
  Pill,
  FileText,
  Activity,
  Baby,
  BookOpen,
  Utensils,
  Dumbbell,
  Upload,
  ScanLine,
  Sparkles,
  Home as HomeIcon,
  Clock,
  User,
  Droplet,
  Scale,
  ArrowRight,
  Plus,
  Minus,
} from 'lucide-react';
import FeatureCard from '@/components/FeatureCard';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import heroAtmosphereBg from '@/src/assets/images/hero_atmosphere_bg_1796460166118.jpg';

type PreviewTab = 'dashboard' | 'library' | 'wellness';

const features = [
  {
    index: '01',
    icon: Activity,
    title: 'Vitals Tracking',
    description:
      'Log heart rate, blood pressure, blood sugar, weight, temperature, and oxygen saturation in one daily view.',
  },
  {
    index: '02',
    icon: Pill,
    title: 'Medication Manager',
    description:
      'Scan prescriptions with AI to extract dosages automatically, schedule reminders, and track adherence.',
  },
  {
    index: '03',
    icon: FileText,
    title: 'AI Lab & Radiology Reports',
    description:
      'Upload pathology PDFs and radiology scans for plain-language explanations and longitudinal comparisons.',
  },
  {
    index: '04',
    icon: BookOpen,
    title: 'Health Library',
    description:
      'Browse the test directory and compare lab panels side by side—purpose, biomarkers detected, and normal ranges.',
  },
  {
    index: '05',
    icon: Utensils,
    title: 'Nutrition & Food Scan',
    description:
      'Photograph meals for quick calorie and macronutrient estimates alongside your daily nutrition log.',
  },
  {
    index: '06',
    icon: Dumbbell,
    title: 'FitCalc & Sleep Tracking',
    description:
      'Monitor recovery score, heart health metrics, sleep duration, and daily fitness calculators in one place.',
  },
  {
    index: '07',
    icon: Baby,
    title: 'Pregnancy & Child Care',
    description:
      'Follow pregnancy week by week and record child growth metrics, vaccinations, and developmental milestones.',
  },
  {
    index: '08',
    icon: Heart,
    title: '30-Day Guided Wellness',
    description:
      'Structured daily checklists and morning routines for skin, hair, liver, kidney, gut, bone, and dental care.',
  },
];

const steps = [
  {
    number: '01',
    title: 'Create your private profile',
    description:
      'Sign in with email or phone to set up your baseline vitals, lifestyle preferences, and reminder schedule.',
  },
  {
    number: '02',
    title: 'Log vitals and scan records',
    description:
      'Record daily readings, upload lab PDFs, photograph prescriptions, and follow structured wellness routines.',
  },
  {
    number: '03',
    title: 'Review clear AI summaries',
    description:
      'Read plain-language explanations, compare lab tests in the Health Library, and export PDF reports anytime.',
  },
];

const faqs = [
  {
    question: 'Is Pi Health free to use?',
    answer:
      'Yes. Pi Health is designed to be free to use, with core features including vitals tracking, medication management, AI report analysis, Health Library, and guided wellness programs available at no cost.',
  },
  {
    question: 'How secure is my health data?',
    answer:
      'Your health data is stored on Firebase Cloud with enterprise-grade encryption. Only you can access your records, and we never sell your information to third parties.',
  },
  {
    question: 'Can I export my health data?',
    answer:
      'Yes. You can export your health reports as PDF files directly from the app. For complete data export requests, contact us at narisnarender@gmail.com.',
  },
  {
    question: 'Is the AI analysis a substitute for a doctor?',
    answer:
      'No. Our AI uses Google Gemini to provide health insights for informational purposes only. It is not a medical device or a substitute for professional medical advice. Always consult a qualified healthcare provider for medical decisions.',
  },
  {
    question: 'When and where will Pi Health be available?',
    answer:
      'Pi Health is currently in development and will be available on Android soon, with iOS support planned for future releases.',
  },
];

const appVitals = [
  { label: 'Heart Rate', value: '72', unit: 'bpm', icon: Activity, iconColor: 'text-[#22A06B]' },
  { label: 'BP', value: '120/80', unit: 'mmHg', icon: Heart, iconColor: 'text-[#22A06B]' },
  { label: 'Sugar', value: '100', unit: 'mg/dL', icon: Droplet, iconColor: 'text-[#D9820B]' },
  { label: 'Weight', value: '70.0', unit: 'kg', icon: Scale, iconColor: 'text-[#EF805E]' },
];

const appModules = [
  { label: 'Vitals', icon: Activity },
  { label: 'Upload', icon: Upload },
  { label: 'Symptoms', icon: Heart },
  { label: 'Reports', icon: FileText },
  { label: 'Radiology', icon: ScanLine },
  { label: 'AI Report', icon: Sparkles },
  { label: 'Nutrition', icon: Utensils },
  { label: 'Medication', icon: Pill },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activePreview, setActivePreview] = useState<PreviewTab>('dashboard');

  return (
    <div className="bg-[var(--color-background)] text-[var(--color-ink)]">
      {/* Hero Section with Minimalist Atmospheric Backdrop */}
      <section className="relative overflow-hidden border-b border-[var(--color-border)]">
        {/* Background Layer: Bespoke Architectural Light + Warm Porcelain Scrim + Subtle Hairline Grid */}
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          <Image
            src={heroAtmosphereBg}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FBF9F6]/70 via-[#FBF9F6]/78 to-[#FBF9F6]" />
          <div className="absolute inset-0 bg-architectural-grid mask-radial-fade" />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Column: Minimalist Editorial Proposition */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2.5 text-[13px] text-[var(--color-ink-secondary)] mb-6">
                <span className="font-medium text-[var(--color-primary)]">Pi Health</span>
                <span aria-hidden="true" className="text-[var(--color-border-strong)]">/</span>
                <span>Available on Android soon</span>
              </div>

              <h1 className="text-[clamp(2.35rem,4.4vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--color-ink)] text-balance mb-6 max-w-xl">
                Your health records, organized with clarity.
              </h1>

              <p className="text-[16px] sm:text-[18px] leading-[1.65] text-[var(--color-ink-secondary)] max-w-lg mb-9">
                Track vitals, medications, lab reports, and guided wellness in one private workspace—paired with plain-language AI insights when you need them.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 px-5 py-3 text-[14px] font-medium text-white bg-[var(--color-ink)] rounded-lg hover:bg-[#262930] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Explore capabilities</span>
                  <ArrowRight className="w-4 h-4 opacity-85" aria-hidden="true" />
                </a>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-[14px] font-medium text-[var(--color-ink)] hover:text-[var(--color-primary)] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Contact team</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right Column: Minimalist Interactive Mobile UI Preview (Echoing Actual Pi Health App) */}
            <div className="lg:col-span-6">
              <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl overflow-hidden">
                {/* Preview Switcher Header */}
                <div className="px-4 sm:px-5 py-3 border-b border-[var(--color-border)] flex flex-wrap items-center justify-between gap-3 bg-[var(--color-surface)]">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white border border-[var(--color-border)] p-0.5 shrink-0">
                      <Image
                        src="/logo.png"
                        alt="Pi Health emblem"
                        width={20}
                        height={20}
                        priority
                        className="w-full h-full rounded-full object-contain"
                      />
                    </span>
                    <span className="text-[13px] font-semibold tracking-tight text-[var(--color-ink)]">
                      PI HEALTH
                    </span>
                  </div>

                  {/* Interactive View Tabs */}
                  <div
                    role="tablist"
                    aria-label="Mobile interface preview"
                    className="flex items-center gap-1 p-0.5 rounded-lg bg-[var(--color-surface-subtle)]"
                  >
                    {(
                      [
                        { id: 'dashboard', label: 'Home' },
                        { id: 'library', label: 'Library' },
                        { id: 'wellness', label: 'Wellness' },
                      ] as const
                    ).map((tab) => {
                      const active = activePreview === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActivePreview(tab.id)}
                          className={`px-3 py-1 text-[12px] font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-xs'
                              : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Inner Mobile Surface — Authentic Warm Ivory Canvas (#FEF5EC) */}
                <div className="bg-[var(--color-app-canvas)] p-5 sm:p-6 min-h-[348px] flex flex-col justify-between">
                  {activePreview === 'dashboard' && (
                    <div className="space-y-4">
                      <div className="flex items-baseline justify-between gap-3">
                        <p
                          className="text-[18px] font-semibold text-[var(--color-ink)] tracking-tight"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          Good Morning, Alex
                        </p>
                        <span
                          className="text-[11px] text-[var(--color-ink-muted)]"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          Today
                        </span>
                      </div>

                      {/* 4 Vital Metric Cards from Actual App */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {appVitals.map((vital) => {
                          const Icon = vital.icon;
                          return (
                            <div
                              key={vital.label}
                              className="bg-white rounded-xl border border-[#F0E6DC] px-3 py-3 text-center"
                            >
                              <Icon
                                className={`w-4 h-4 mx-auto mb-1.5 ${vital.iconColor}`}
                                strokeWidth={1.8}
                                aria-hidden="true"
                              />
                              <p className="text-[11px] text-[var(--color-ink-muted)]">
                                {vital.label}
                              </p>
                              <p className="text-[15px] font-semibold text-[var(--color-ink)] tabular-nums mt-0.5">
                                {vital.value}
                              </p>
                              <p className="text-[10px] text-[var(--color-ink-muted)]">
                                {vital.unit}
                              </p>
                            </div>
                          );
                        })}
                      </div>

                      {/* 4x2 Quick Modules Echoing Actual Home Grid */}
                      <div className="grid grid-cols-4 gap-2.5">
                        {appModules.map((mod) => {
                          const Icon = mod.icon;
                          return (
                            <div
                              key={mod.label}
                              className="bg-white rounded-xl border border-[#F0E6DC] py-3 px-1.5 flex flex-col items-center justify-center gap-1.5"
                            >
                              <span className="w-8 h-8 rounded-full bg-[var(--color-primary-light)] flex items-center justify-center">
                                <Icon
                                  className="w-3.5 h-3.5 text-[var(--color-primary-vivid)]"
                                  strokeWidth={1.75}
                                  aria-hidden="true"
                                />
                              </span>
                              <span className="text-[11px] font-medium text-[var(--color-ink)] truncate max-w-full">
                                {mod.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {activePreview === 'library' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#EFE3D7]">
                        <p className="text-[15px] font-semibold text-[var(--color-ink)]">
                          Health Library · Comparison
                        </p>
                        <span className="text-[11px] font-medium text-[var(--color-primary)]">
                          Learning Zone
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="bg-white rounded-xl border border-[#F0E6DC] p-4 space-y-2.5">
                          <p className="text-[13px] font-semibold text-[var(--color-ink)]">
                            Complete Blood Count (CBC)
                          </p>
                          <div>
                            <p className="text-[11px] font-medium text-[var(--color-primary)]">
                              Purpose
                            </p>
                            <p className="text-[12px] leading-relaxed text-[var(--color-ink-secondary)] mt-0.5">
                              Evaluates overall health and detects anemia, infection, and blood disorders.
                            </p>
                          </div>
                          <div>
                            <p className="text-[11px] font-medium text-[var(--color-primary)]">
                              Normal Range
                            </p>
                            <p
                              className="text-[11px] text-[var(--color-ink-secondary)] tabular-nums mt-0.5"
                              style={{ fontFamily: 'var(--font-mono)' }}
                            >
                              RBC 4.5–5.5M/µL · WBC 4–11k/µL
                            </p>
                          </div>
                        </div>

                        <div className="bg-white rounded-xl border border-[#F0E6DC] p-4 space-y-2.5">
                          <p className="text-[13px] font-semibold text-[var(--color-ink)]">
                            Liver Function Tests (LFT)
                          </p>
                          <div>
                            <p className="text-[11px] font-medium text-[var(--color-primary)]">
                              Purpose
                            </p>
                            <p className="text-[12px] leading-relaxed text-[var(--color-ink-secondary)] mt-0.5">
                              Assesses liver enzymes, proteins, and bilirubin levels to monitor liver health.
                            </p>
                          </div>
                          <div>
                            <p className="text-[11px] font-medium text-[var(--color-primary)]">
                              Normal Range
                            </p>
                            <p
                              className="text-[11px] text-[var(--color-ink-secondary)] tabular-nums mt-0.5"
                              style={{ fontFamily: 'var(--font-mono)' }}
                            >
                              ALT 7–56 U/L · AST 10–40 U/L
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white rounded-xl border border-[#F0E6DC] px-4 py-3 flex items-center justify-between text-[12px]">
                        <span className="text-[var(--color-ink-secondary)]">
                          Directory covers pathology &amp; radiology panels
                        </span>
                        <span
                          className="text-[11px] text-[var(--color-ink-muted)]"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          Side-by-side
                        </span>
                      </div>
                    </div>
                  )}

                  {activePreview === 'wellness' && (
                    <div className="space-y-3.5">
                      <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#EFE3D7]">
                        <p className="text-[15px] font-semibold text-[var(--color-ink)]">
                          Skin &amp; Hair Care
                        </p>
                        <span
                          className="text-[11px] text-[var(--color-ink-muted)]"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          30-day program
                        </span>
                      </div>

                      <div className="bg-white rounded-xl border border-[#F0E6DC] divide-y divide-[#F4ECE4]">
                        {[
                          { task: 'Take hair vitamins (if prescribed)', time: '14:00' },
                          { task: '5-minute scalp massage', time: '20:00' },
                          { task: 'Complete night skincare routine', time: '22:00' },
                        ].map((item) => (
                          <div
                            key={item.task}
                            className="px-3.5 py-2.5 flex items-center justify-between gap-3"
                          >
                            <span className="text-[12px] text-[var(--color-ink)]">
                              {item.task}
                            </span>
                            <span
                              className="text-[11px] text-[var(--color-ink-muted)] tabular-nums shrink-0"
                              style={{ fontFamily: 'var(--font-mono)' }}
                            >
                              {item.time}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="bg-white rounded-xl border border-[#F0E6DC] p-3.5">
                        <p className="text-[12px] font-semibold text-[var(--color-ink)] mb-2.5">
                          Morning Routine
                        </p>
                        <div className="space-y-2">
                          {[
                            { step: '1', name: 'Gentle Cleanser', duration: '2 min' },
                            { step: '2', name: 'Toner', duration: '1 min' },
                            { step: '3', name: 'Vitamin C Serum', duration: '2 min' },
                          ].map((routine) => (
                            <div
                              key={routine.step}
                              className="flex items-center justify-between bg-[var(--color-app-canvas)]/70 rounded-lg px-3 py-2"
                            >
                              <div className="flex items-center gap-2.5">
                                <span className="w-5 h-5 rounded-full bg-[var(--color-primary-vivid)] text-white text-[11px] font-semibold inline-flex items-center justify-center shrink-0">
                                  {routine.step}
                                </span>
                                <span className="text-[12px] font-medium text-[var(--color-ink)]">
                                  {routine.name}
                                </span>
                              </div>
                              <span className="text-[11px] text-[var(--color-ink-muted)]">
                                {routine.duration}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Distilled Bottom App Navigation Echoing Real Mobile Bar */}
                  <div className="mt-5 bg-white rounded-xl border border-[#F0E6DC] px-4 py-2 flex items-center justify-between text-[10px] text-[var(--color-ink-muted)]">
                    <span className="flex flex-col items-center gap-0.5 text-[var(--color-primary)] font-medium">
                      <HomeIcon className="w-3.5 h-3.5" aria-hidden="true" />
                      Home
                    </span>
                    <span className="flex flex-col items-center gap-0.5">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      History
                    </span>
                    <span className="flex flex-col items-center gap-0.5">
                      <span className="w-7 h-7 -mt-3 rounded-full bg-[var(--color-primary-vivid)] text-white inline-flex items-center justify-center shadow-xs">
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="text-[var(--color-primary)] font-medium">Analyze</span>
                    </span>
                    <span className="flex flex-col items-center gap-0.5">
                      <Activity className="w-3.5 h-3.5" aria-hidden="true" />
                      Vitals
                    </span>
                    <span className="flex flex-col items-center gap-0.5">
                      <User className="w-3.5 h-3.5" aria-hidden="true" />
                      Profile
                    </span>
                  </div>
                </div>

                {/* Quiet Preview Footer */}
                <div className="px-5 py-3.5 bg-[var(--color-surface)] border-t border-[var(--color-border)] flex items-center justify-between gap-4 text-[12px] text-[var(--color-ink-secondary)]">
                  <span>Available on Android soon · iOS planned</span>
                  <Link
                    href="/privacy"
                    className="text-[var(--color-ink)] hover:text-[var(--color-primary)] font-medium transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    Privacy &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Quiet Baseline Strip */}
          <div className="mt-16 pt-8 border-t border-[var(--color-border)] grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            <div>
              <p
                className="text-[22px] font-semibold text-[var(--color-ink)] tabular-nums tracking-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                50+
              </p>
              <p className="text-[13px] text-[var(--color-ink-secondary)] mt-1">
                Health metrics, vitals, and lab parameters tracked over time
              </p>
            </div>
            <div>
              <p
                className="text-[22px] font-semibold text-[var(--color-ink)] tracking-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Gemini AI
              </p>
              <p className="text-[13px] text-[var(--color-ink-secondary)] mt-1">
                Plain-language summaries for lab reports, prescriptions, and meals
              </p>
            </div>
            <div>
              <p
                className="text-[22px] font-semibold text-[var(--color-ink)] tracking-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Private by default
              </p>
              <p className="text-[13px] text-[var(--color-ink-secondary)] mt-1">
                Encrypted storage with PDF export and permanent account deletion
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Section — Hairline Grid */}
      <section id="features" className="py-20 sm:py-28">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12 sm:mb-16">
            <p className="text-[13px] font-medium text-[var(--color-primary)] mb-3">
              Capabilities
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-semibold leading-[1.15] tracking-[-0.03em] text-[var(--color-ink)] text-balance mb-4">
              Built for everyday health tracking and long-term clarity.
            </h2>
            <p className="text-[16px] leading-[1.65] text-[var(--color-ink-secondary)]">
              Every module in the Pi Health app focuses on calm, structured record-keeping—from routine blood pressure logs to comparing lab results across visits.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--color-border)] border border-[var(--color-border)] rounded-xl overflow-hidden">
            {features.map((feature) => (
              <FeatureCard
                key={feature.index}
                index={feature.index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works — Architectural Sequence */}
      <section
        id="how-it-works"
        className="py-20 sm:py-28 border-t border-[var(--color-border)] bg-[var(--color-surface)]"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-[13px] font-medium text-[var(--color-primary)] mb-3">
                Workflow
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-semibold leading-[1.15] tracking-[-0.03em] text-[var(--color-ink)] text-balance mb-4">
                Three steps from scattered records to a clear timeline.
              </h2>
              <p className="text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
                No complex setup or clinical jargon required. Start with a single reading or upload an existing report.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[var(--color-border)] border-t lg:border-t-0 border-[var(--color-border)]">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="py-7 first:lg:pt-1 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <span
                    className="sm:col-span-2 text-[13px] text-[var(--color-primary)] tabular-nums"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {step.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="text-[18px] font-semibold text-[var(--color-ink)] mb-2 tracking-[-0.015em]">
                      {step.title}
                    </h3>
                    <p className="text-[15px] leading-[1.65] text-[var(--color-ink-secondary)] max-w-xl">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Privacy & Data Ownership */}
      <section className="py-20 sm:py-28 border-t border-[var(--color-border)]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[var(--color-primary)] mb-3">
                Privacy &amp; Security
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-semibold leading-[1.15] tracking-[-0.03em] text-[var(--color-ink)] text-balance mb-4">
                Your health data belongs strictly to you.
              </h2>
              <p className="text-[15px] leading-[1.65] text-[var(--color-ink-secondary)] mb-6">
                Pi Health stores records on Firebase Cloud Firestore with enterprise-grade encryption. We never sell personal health data or share it with advertisers.
              </p>
              <div className="flex flex-wrap items-center gap-6 text-[14px] font-medium">
                <Link
                  href="/privacy"
                  className="inline-flex items-center gap-1.5 text-[var(--color-ink)] hover:text-[var(--color-primary)] transition-colors duration-150"
                >
                  <span>Read Privacy Policy</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/data-deletion"
                  className="text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors duration-150"
                >
                  Data Deletion Policy
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl divide-y divide-[var(--color-border)]">
              <div className="p-6 sm:p-7">
                <h3 className="text-[16px] font-semibold text-[var(--color-ink)] mb-1.5">
                  Encrypted cloud storage
                </h3>
                <p className="text-[14px] leading-[1.65] text-[var(--color-ink-secondary)]">
                  Account credentials, vitals logs, and uploaded documents are protected with Firebase Authentication and encrypted cloud storage.
                </p>
              </div>
              <div className="p-6 sm:p-7">
                <h3 className="text-[16px] font-semibold text-[var(--color-ink)] mb-1.5">
                  Zero data selling
                </h3>
                <p className="text-[14px] leading-[1.65] text-[var(--color-ink-secondary)]">
                  Your records are never sold to third parties or shared with marketers. Third-party processing is strictly limited to storage and user-requested AI summaries.
                </p>
              </div>
              <div className="p-6 sm:p-7">
                <h3 className="text-[16px] font-semibold text-[var(--color-ink)] mb-1.5">
                  Full export and permanent removal
                </h3>
                <p className="text-[14px] leading-[1.65] text-[var(--color-ink-secondary)]">
                  Export health reports as PDF anytime or permanently delete your account and all uploaded files directly in settings or by email.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section — Editorial Hairline Accordion */}
      <section
        id="faq"
        className="py-20 sm:py-28 border-t border-[var(--color-border)] bg-[var(--color-surface)]"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="text-[13px] font-medium text-[var(--color-primary)] mb-3">
                Questions
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-semibold leading-[1.15] tracking-[-0.03em] text-[var(--color-ink)] text-balance mb-4">
                Frequently asked questions.
              </h2>
              <p className="text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
                Need something specific?{' '}
                <Link
                  href="/contact"
                  className="text-[var(--color-ink)] underline underline-offset-4 decoration-[var(--color-border-strong)] hover:decoration-[var(--color-ink)] transition-colors"
                >
                  Contact our team
                </Link>
                .
              </p>
            </div>

            <div className="lg:col-span-8 border-t border-[var(--color-border)] divide-y divide-[var(--color-border)]">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left group"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                    >
                      <span className="text-[16px] font-medium text-[var(--color-ink)] group-hover:text-[var(--color-primary)] transition-colors duration-150">
                        {faq.question}
                      </span>
                      <span className="shrink-0 text-[var(--color-ink-muted)] group-hover:text-[var(--color-ink)] transition-colors duration-150">
                        {isOpen ? (
                          <Minus className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Plus className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-answer-${index}`}
                        role="region"
                        className="pb-6 pr-10 text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Final Callout — Honest Coming Soon Band (No Download Buttons) */}
      <section className="py-20 sm:py-24 border-t border-[var(--color-border)]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="bg-[var(--color-ink)] text-white rounded-2xl px-7 py-12 sm:px-14 sm:py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <p className="text-[13px] text-[#F5A88F] mb-3">
                In Development · Available on Android soon
              </p>
              <h2 className="text-[26px] sm:text-[34px] font-semibold leading-[1.15] tracking-[-0.03em] text-balance mb-3">
                Keep your health records in one calm, private place.
              </h2>
              <p className="text-[15px] leading-[1.65] text-white/70">
                Pi Health is currently being prepared for release on Android. Have questions, feedback, or privacy inquiries? Reach out directly.
              </p>
            </div>

            <div className="shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-medium text-[var(--color-ink)] bg-white rounded-lg hover:bg-[#F5EFE8] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
