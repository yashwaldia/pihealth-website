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
} from 'lucide-react';
import FeatureCard from '@/components/FeatureCard';
import {
  CountUpNumber,
  FadeInUp,
  MaskedReveal,
  ORGANIC_EASE,
  ParallaxFrame,
  StaggerGrid,
  StaggerItem,
} from '@/components/MotionPrimitives';
import {
  DAILY_VITALS,
  FITCALC_GROUPS,
  HOW_WE_MEASURE_STEPS,
  PATHOLOGY_PANELS,
  REPO_SUMMARY_STATS,
  WELLNESS_PROGRAMS,
} from '@/lib/healthMetricsData';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import editorialMorningVitals from '@/src/assets/images/editorial_morning_vitals_1798348645496.jpg';
import editorialLabPrecision from '@/src/assets/images/editorial_lab_precision_1798348645998.jpg';
import editorialNutritionCraft from '@/src/assets/images/editorial_nutrition_craft_1798348646612.jpg';
import editorialMovementCalm from '@/src/assets/images/editorial_movement_calm_1798348646020.jpg';

type PreviewTab = 'dashboard' | 'library' | 'wellness';
type MeasureTab = 'vitals' | 'labs' | 'fitcalc' | 'wellness';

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
      'Monitor recovery score, heart health metrics, sleep duration, and 19 fitness calculators in one place.',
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
  { label: 'Heart Rate', num: 72, unit: 'bpm', icon: Activity, iconColor: 'text-[#22A06B]' },
  { label: 'BP', value: '120/80', unit: 'mmHg', icon: Heart, iconColor: 'text-[#22A06B]' },
  { label: 'Sugar', num: 100, unit: 'mg/dL', icon: Droplet, iconColor: 'text-[#D9820B]' },
  { label: 'Weight', num: 70.0, decimals: 1, unit: 'kg', icon: Scale, iconColor: 'text-[#EF805E]' },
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

const editorialCards = [
  {
    title: 'Morning Vitals & Baselines',
    subtitle: 'Heart rate, blood pressure, glucose, SpO₂, and temperature logged cleanly every day.',
    href: '/what-we-measure#daily-vitals',
    image: editorialMorningVitals,
    alt: 'Minimal warm travertine surface bathed in morning sunlight with frosted glass and ceramic mug',
    span: 'lg:col-span-7',
  },
  {
    title: 'Lab & Radiology Clarity',
    subtitle: '8 core pathology panels and 25 imaging study guides explained in plain language.',
    href: '/what-we-measure#lab-panels',
    image: editorialLabPrecision,
    alt: 'Clear glass laboratory slides and frosted vials on pale stone slab',
    span: 'lg:col-span-5',
  },
  {
    title: 'Meal & Macro Awareness',
    subtitle: 'Photograph meals to estimate calories, macronutrients, and potential nutrient gaps.',
    href: '/what-we-measure#fitcalc',
    image: editorialNutritionCraft,
    alt: 'Overhead minimal breakfast bowl with avocado, heirloom tomatoes, and soft-boiled egg on linen',
    span: 'lg:col-span-5',
  },
  {
    title: 'Recovery, Cardio & Sleep',
    subtitle: '19 FitCalc calculators spanning VO₂max, heart rate zones, sleep quality, and stress.',
    href: '/what-we-measure#wellness',
    image: editorialMovementCalm,
    alt: 'Athlete pausing calmly in golden morning sunlight inside a minimalist architectural courtyard',
    span: 'lg:col-span-7',
  },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activePreview, setActivePreview] = useState<PreviewTab>('dashboard');
  const [activeMeasureTab, setActiveMeasureTab] = useState<MeasureTab>('vitals');
  const [shimmerKey, setShimmerKey] = useState(0);

  const handlePreviewSwitch = (tab: PreviewTab) => {
    if (tab === activePreview) return;
    setActivePreview(tab);
    setShimmerKey((k) => k + 1);
  };

  return (
    <div className="bg-[var(--color-background)] text-[var(--color-ink)]">
      {/* Hero Section with Atmospheric Light & Kinetic Motion */}
      <section className="relative overflow-hidden border-b border-[var(--color-border)]">
        {/* Background Layer: Clean Minimalist Warm Radial Wash + Whisper Architectural Grid */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_78%_58%_at_50%_-10%,rgba(255,244,232,0.92)_0%,rgba(251,249,246,0)_72%)]" />
          <div className="absolute -top-28 right-[-8%] w-[520px] h-[520px] sm:w-[680px] sm:h-[680px] rounded-full bg-[radial-gradient(circle,rgba(239,128,94,0.14)_0%,rgba(239,128,94,0)_68%)] animate-ambient-drift" />
          <div className="absolute bottom-[-18%] left-[-10%] w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(240,224,205,0.45)_0%,rgba(240,224,205,0)_70%)]" />
          <div className="absolute inset-0 bg-architectural-grid mask-radial-fade opacity-80" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--color-background)] to-transparent" />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Column: Masked Editorial Reveal */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <FadeInUp immediate delay={0.04} offset={12}>
                <div className="flex flex-wrap items-center gap-2.5 text-[13px] text-[var(--color-ink-secondary)] mb-6">
                  <span className="font-medium text-[var(--color-primary)]">Pi Health</span>
                  <span aria-hidden="true" className="text-[var(--color-border-strong)]">/</span>
                  <span>Available on Android soon</span>
                </div>
              </FadeInUp>

              <h1 className="text-[clamp(2.4rem,4.5vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.038em] text-[var(--color-ink)] text-balance mb-6 max-w-xl">
                <MaskedReveal delay={0.08}>
                  <span className="block">Your health records,</span>
                </MaskedReveal>
                <MaskedReveal delay={0.18}>
                  <span className="block">organized with clarity.</span>
                </MaskedReveal>
              </h1>

              <FadeInUp immediate delay={0.28} offset={14}>
                <p className="text-[16px] sm:text-[18px] leading-[1.65] text-[var(--color-ink-secondary)] max-w-lg mb-9">
                  Track vitals, medications, lab reports, and guided wellness in one private workspace—paired with plain-language AI insights when you need them.
                </p>
              </FadeInUp>

              <FadeInUp immediate delay={0.36} offset={14}>
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <Link
                    href="/what-we-measure"
                    className="group inline-flex items-center gap-2 px-5 py-3 text-[14px] font-medium text-white bg-[var(--color-ink)] rounded-lg hover:bg-[#262930] transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0"
                  >
                    <span>What we measure</span>
                    <ArrowRight
                      className="w-4 h-4 opacity-85 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>

                  <a
                    href="#features"
                    className="inline-flex items-center gap-1.5 px-4 py-3 text-[14px] font-medium text-[var(--color-ink)] hover:text-[var(--color-primary)] transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>Explore capabilities</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </FadeInUp>
            </div>

            {/* Right Column: Parallax Interactive Mobile Preview with Shared-Element Tabs */}
            <div className="lg:col-span-6">
              <ParallaxFrame distance={16}>
                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.72, delay: 0.16, ease: ORGANIC_EASE }}
                  className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl overflow-hidden shadow-[0_24px_60px_-28px_rgba(22,24,29,0.12)]"
                >
                  {/* Preview Switcher Header */}
                  <div className="px-3.5 sm:px-5 py-2.5 sm:py-3 border-b border-[var(--color-border)] flex flex-wrap items-center justify-between gap-2.5 bg-[var(--color-surface)]">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <Image
                        src="/logo.png"
                        alt="Pi Health emblem"
                        width={36}
                        height={36}
                        priority
                        className="w-8 h-8 sm:w-9 sm:h-9 object-contain mix-blend-multiply shrink-0"
                      />
                      <span className="text-[12.5px] sm:text-[13px] font-semibold tracking-tight text-[var(--color-ink)]">
                        PI HEALTH
                      </span>
                    </div>

                    {/* Gliding Shared-Element Tabs (Bevel-inspired) */}
                    <div
                      role="tablist"
                      aria-label="Mobile interface preview"
                      className="flex items-center gap-0.5 p-0.5 rounded-lg bg-[var(--color-surface-subtle)]"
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
                            onClick={() => handlePreviewSwitch(tab.id)}
                            className={`relative px-2.5 sm:px-3 py-1 text-[11.5px] sm:text-[12px] font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 z-10 ${
                              active
                                ? 'text-[var(--color-ink)]'
                                : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="preview-active-tab"
                                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                                className="absolute inset-0 bg-[var(--color-surface)] rounded-md shadow-xs -z-10"
                              />
                            )}
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Inner Mobile Surface — Warm Ivory Canvas (#FEF5EC) */}
                  <div
                    key={shimmerKey}
                    className={`relative overflow-hidden bg-[var(--color-app-canvas)] p-3.5 sm:p-6 min-h-[340px] sm:min-h-[352px] flex flex-col justify-between ${
                      shimmerKey > 0 ? 'shimmer-sweep' : ''
                    }`}
                  >
                    <AnimatePresence mode="wait">
                      {activePreview === 'dashboard' && (
                        <motion.div
                          key="dashboard"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.24, ease: ORGANIC_EASE }}
                          className="space-y-4"
                        >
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

                          {/* 4 Vital Metric Cards */}
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
                            {appVitals.map((vital) => {
                              const Icon = vital.icon;
                              return (
                                <motion.div
                                  key={vital.label}
                                  whileHover={{ y: -2 }}
                                  whileTap={{ scale: 0.97 }}
                                  transition={{ duration: 0.16, ease: ORGANIC_EASE }}
                                  className="bg-white rounded-xl border border-[#F0E6DC] px-2.5 sm:px-3 py-2.5 sm:py-3 text-center cursor-default min-w-0"
                                >
                                  <Icon
                                    className={`w-4 h-4 mx-auto mb-1.5 ${vital.iconColor}`}
                                    strokeWidth={1.8}
                                    aria-hidden="true"
                                  />
                                  <p className="text-[11px] text-[var(--color-ink-muted)] truncate">
                                    {vital.label}
                                  </p>
                                  <p className="text-[14px] sm:text-[15px] font-semibold text-[var(--color-ink)] tabular-nums mt-0.5">
                                    {typeof vital.num === 'number' ? (
                                      <CountUpNumber
                                        value={vital.num}
                                        decimals={vital.decimals ?? 0}
                                        duration={0.85}
                                      />
                                    ) : (
                                      vital.value
                                    )}
                                  </p>
                                  <p className="text-[10px] text-[var(--color-ink-muted)]">
                                    {vital.unit}
                                  </p>
                                </motion.div>
                              );
                            })}
                          </div>

                          {/* 4x2 Quick Modules */}
                          <div className="grid grid-cols-2 min-[400px]:grid-cols-4 gap-2 sm:gap-2.5">
                            {appModules.map((mod) => {
                              const Icon = mod.icon;
                              return (
                                <motion.div
                                  key={mod.label}
                                  whileHover={{ y: -2 }}
                                  whileTap={{ scale: 0.96 }}
                                  transition={{ duration: 0.15, ease: ORGANIC_EASE }}
                                  className="bg-white rounded-xl border border-[#F0E6DC] py-2.5 sm:py-3 px-1.5 flex flex-col items-center justify-center gap-1.5 cursor-default min-w-0"
                                >
                                  <span className="w-8 h-8 rounded-full bg-[var(--color-primary-light)] flex items-center justify-center">
                                    <Icon
                                      className="w-3.5 h-3.5 text-[var(--color-primary-vivid)]"
                                      strokeWidth={1.75}
                                      aria-hidden="true"
                                    />
                                  </span>
                                  <span className="text-[10.5px] sm:text-[11px] font-medium text-[var(--color-ink)] text-center leading-tight">
                                    {mod.label}
                                  </span>
                                </motion.div>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}

                      {activePreview === 'library' && (
                        <motion.div
                          key="library"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.24, ease: ORGANIC_EASE }}
                          className="space-y-4"
                        >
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
                              8 pathology panels &amp; 25 imaging studies
                            </span>
                            <span
                              className="text-[11px] text-[var(--color-ink-muted)]"
                              style={{ fontFamily: 'var(--font-mono)' }}
                            >
                              Side-by-side
                            </span>
                          </div>
                        </motion.div>
                      )}

                      {activePreview === 'wellness' && (
                        <motion.div
                          key="wellness"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.24, ease: ORGANIC_EASE }}
                          className="space-y-3.5"
                        >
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
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Distilled Bottom App Navigation */}
                    <div className="mt-5 bg-white rounded-xl border border-[#F0E6DC] px-2 sm:px-4 py-2 flex items-center justify-between gap-1 text-[9.5px] sm:text-[10px] text-[var(--color-ink-muted)]">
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
                  <div className="px-3.5 sm:px-5 py-3 sm:py-3.5 bg-[var(--color-surface)] border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-2 text-[12px] text-[var(--color-ink-secondary)]">
                    <span>Available on Android soon · iOS planned</span>
                    <Link
                      href="/what-we-measure"
                      className="text-[var(--color-ink)] hover:text-[var(--color-primary)] font-medium transition-colors duration-150 whitespace-nowrap shrink-0"
                    >
                      All metrics &rarr;
                    </Link>
                  </div>
                </motion.div>
              </ParallaxFrame>
            </div>
          </div>

          {/* Animated Repo-Verified Baseline Strip */}
          <div className="mt-16 pt-8 border-t border-[var(--color-border)] grid grid-cols-2 lg:grid-cols-4 gap-8">
            {REPO_SUMMARY_STATS.map((stat, idx) => (
              <FadeInUp key={stat.label} delay={0.05 * idx} offset={14}>
                <div>
                  <p
                    className="text-[28px] sm:text-[32px] font-semibold text-[var(--color-ink)] tracking-tight leading-none"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    <CountUpNumber value={stat.value} suffix={stat.suffix} duration={0.95} />
                  </p>
                  <p className="text-[13px] leading-[1.5] text-[var(--color-ink-secondary)] mt-2 max-w-[220px]">
                    {stat.label}
                  </p>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Photography Grid (Superpower / Function Health sharpness) */}
      <section className="py-20 sm:py-28">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <FadeInUp className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <p className="text-[13px] font-medium text-[var(--color-primary)] mb-3">
                Inside Pi Health
              </p>
              <h2 className="text-[28px] sm:text-[38px] font-semibold leading-[1.12] tracking-[-0.032em] text-[var(--color-ink)] text-balance">
                Every layer of your health, measured with calm precision.
              </h2>
            </div>
            <Link
              href="/what-we-measure"
              className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--color-ink)] hover:text-[var(--color-primary)] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View full biomarker index</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </FadeInUp>

          <StaggerGrid className="grid grid-cols-1 lg:grid-cols-12 gap-5" stagger={0.08}>
            {editorialCards.map((card) => (
              <StaggerItem key={card.title} className={card.span}>
                <Link
                  href={card.href}
                  className="group relative block w-full h-[280px] sm:h-[340px] lg:h-[370px] rounded-2xl overflow-hidden bg-[var(--color-surface-subtle)] border border-[var(--color-border)]"
                >
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#16181D]/82 via-[#16181D]/28 to-transparent transition-opacity duration-300"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex items-end justify-between gap-4">
                    <div className="max-w-md">
                      <h3 className="text-[20px] sm:text-[22px] font-semibold text-white tracking-[-0.02em] mb-1.5">
                        {card.title}
                      </h3>
                      <p className="text-[14px] leading-[1.55] text-white/80">
                        {card.subtitle}
                      </p>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm text-white inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Interactive "What We Measure" Preview Section */}
      <section className="py-20 sm:py-28 border-t border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <FadeInUp className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
            <div className="max-w-xl">
              <p className="text-[13px] font-medium text-[var(--color-primary)] mb-3">
                What We Measure
              </p>
              <h2 className="text-[28px] sm:text-[36px] font-semibold leading-[1.15] tracking-[-0.03em] text-[var(--color-ink)] text-balance">
                From daily vitals to full pathology panels and recovery scores.
              </h2>
            </div>

            {/* Gliding Underline Filter Tabs */}
            <div
              role="tablist"
              aria-label="Measurement categories"
              className="flex items-center gap-5 sm:gap-6 border-b border-[var(--color-border)] overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 shrink-0"
            >
              {(
                [
                  { id: 'vitals', label: 'Daily Vitals' },
                  { id: 'labs', label: 'Lab Panels' },
                  { id: 'fitcalc', label: 'FitCalc' },
                  { id: 'wellness', label: 'Wellness' },
                ] as const
              ).map((tab) => {
                const active = activeMeasureTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveMeasureTab(tab.id)}
                    className={`relative pb-3 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      active
                        ? 'text-[var(--color-ink)]'
                        : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                    }`}
                  >
                    {tab.label}
                    {active && (
                      <motion.span
                        layoutId="measure-section-underline"
                        transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-[var(--color-primary-vivid)]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </FadeInUp>

          <AnimatePresence mode="wait">
            {activeMeasureTab === 'vitals' && (
              <motion.div
                key="vitals"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: ORGANIC_EASE }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--color-border)] border border-[var(--color-border)] rounded-xl overflow-hidden"
              >
                {DAILY_VITALS.map((vital) => (
                  <div
                    key={vital.name}
                    className="bg-[var(--color-background)] p-6 hover:bg-[var(--color-app-canvas)]/55 transition-colors duration-150"
                  >
                    <div className="flex items-baseline justify-between gap-3 mb-2">
                      <h3 className="text-[16px] font-semibold text-[var(--color-ink)]">
                        {vital.name}
                      </h3>
                      <span
                        className="text-[12px] text-[var(--color-primary)] shrink-0"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {vital.unit}
                      </span>
                    </div>
                    <p className="text-[14px] leading-[1.6] text-[var(--color-ink-secondary)]">
                      {vital.focus}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}

            {activeMeasureTab === 'labs' && (
              <motion.div
                key="labs"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: ORGANIC_EASE }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--color-border)] border border-[var(--color-border)] rounded-xl overflow-hidden"
              >
                {PATHOLOGY_PANELS.map((panel) => (
                  <div
                    key={panel.code}
                    className="bg-[var(--color-background)] p-6 hover:bg-[var(--color-app-canvas)]/55 transition-colors duration-150"
                  >
                    <span
                      className="text-[12px] text-[var(--color-primary)] block mb-2"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {panel.code}
                    </span>
                    <h3 className="text-[15px] font-semibold text-[var(--color-ink)] mb-1.5">
                      {panel.name}
                    </h3>
                    <p className="text-[13px] leading-[1.6] text-[var(--color-ink-secondary)]">
                      {panel.focus}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}

            {activeMeasureTab === 'fitcalc' && (
              <motion.div
                key="fitcalc"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: ORGANIC_EASE }}
                className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[var(--color-border)] border border-[var(--color-border)] rounded-xl overflow-hidden"
              >
                {FITCALC_GROUPS.map((group) => (
                  <div
                    key={group.id}
                    className="bg-[var(--color-background)] p-5 sm:p-7"
                  >
                    <h3 className="text-[17px] font-semibold text-[var(--color-ink)] mb-1">
                      {group.title}
                    </h3>
                    <p className="text-[13px] text-[var(--color-ink-secondary)] mb-4">
                      {group.subtitle}
                    </p>
                    <p className="text-[14px] leading-[1.85] text-[var(--color-ink)]">
                      {group.metrics.map((m) => m.name).join(' · ')}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}

            {activeMeasureTab === 'wellness' && (
              <motion.div
                key="wellness"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: ORGANIC_EASE }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--color-border)] border border-[var(--color-border)] rounded-xl overflow-hidden"
              >
                {WELLNESS_PROGRAMS.map((program) => (
                  <div
                    key={program.title}
                    className="bg-[var(--color-background)] p-6 hover:bg-[var(--color-app-canvas)]/55 transition-colors duration-150"
                  >
                    <div className="flex items-baseline justify-between gap-2 mb-2">
                      <h3 className="text-[15px] font-semibold text-[var(--color-ink)]">
                        {program.title}
                      </h3>
                      <span
                        className="text-[11px] text-[var(--color-ink-muted)] shrink-0"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {program.duration}
                      </span>
                    </div>
                    <p className="text-[13px] leading-[1.6] text-[var(--color-ink-secondary)]">
                      {program.focus}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-10 sm:mt-12 pt-1 flex justify-start sm:justify-end">
            <Link
              href="/what-we-measure"
              className="group inline-flex items-center gap-2 text-[14px] font-medium leading-snug text-[var(--color-ink)] hover:text-[var(--color-primary)] transition-colors"
            >
              <span>Explore all 25 radiology studies &amp; methodology</span>
              <ArrowRight
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* How We Measure — 4-Stage Horizontal Pipeline */}
      <section
        id="how-it-works"
        className="py-20 sm:py-28 border-t border-[var(--color-border)]"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <FadeInUp className="max-w-2xl mb-12 sm:mb-14">
            <p className="text-[13px] font-medium text-[var(--color-primary)] mb-3">
              How We Measure
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-semibold leading-[1.15] tracking-[-0.03em] text-[var(--color-ink)] text-balance mb-4">
              From raw uploads to structured, readable timelines.
            </h2>
            <p className="text-[16px] leading-[1.65] text-[var(--color-ink-secondary)]">
              Mathematical formulas handle every fitness and recovery score; AI assists with extracting documents and explaining unfamiliar medical terms.
            </p>
          </FadeInUp>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-8 border-t border-[var(--color-border)]">
            {HOW_WE_MEASURE_STEPS.map((item) => (
              <StaggerItem key={item.step}>
                <span
                  className="text-[13px] text-[var(--color-primary)] tabular-nums block mb-4"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {item.step}
                </span>
                <h3 className="text-[18px] font-semibold text-[var(--color-ink)] mb-2.5 tracking-[-0.015em]">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-[1.65] text-[var(--color-ink-secondary)]">
                  {item.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Capabilities Section — Hairline Grid */}
      <section id="features" className="py-20 sm:py-28 border-t border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <FadeInUp className="max-w-2xl mb-12 sm:mb-16">
            <p className="text-[13px] font-medium text-[var(--color-primary)] mb-3">
              Capabilities
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-semibold leading-[1.15] tracking-[-0.03em] text-[var(--color-ink)] text-balance mb-4">
              Built for everyday health tracking and long-term clarity.
            </h2>
            <p className="text-[16px] leading-[1.65] text-[var(--color-ink-secondary)]">
              Every module in the Pi Health app focuses on calm, structured record-keeping—from routine blood pressure logs to comparing lab results across visits.
            </p>
          </FadeInUp>

          <StaggerGrid
            stagger={0.045}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--color-border)] border border-[var(--color-border)] rounded-xl overflow-hidden"
          >
            {features.map((feature) => (
              <StaggerItem key={feature.index} className="h-full">
                <FeatureCard
                  index={feature.index}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Privacy & Data Ownership */}
      <section className="py-20 sm:py-28 border-t border-[var(--color-border)]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <FadeInUp className="lg:col-span-5">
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
                  className="group inline-flex items-center gap-1.5 text-[var(--color-ink)] hover:text-[var(--color-primary)] transition-colors duration-150"
                >
                  <span>Read Privacy Policy</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/data-deletion"
                  className="text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors duration-150"
                >
                  Data Deletion Policy
                </Link>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.08} className="lg:col-span-7">
              <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl divide-y divide-[var(--color-border)]">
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
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* FAQ Section — Smooth Animated Hairline Accordion */}
      <section
        id="faq"
        className="py-20 sm:py-28 border-t border-[var(--color-border)] bg-[var(--color-surface)]"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <FadeInUp className="lg:col-span-4">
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
            </FadeInUp>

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
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.22, ease: ORGANIC_EASE }}
                        className="shrink-0 text-[var(--color-ink-muted)] group-hover:text-[var(--color-ink)] transition-colors duration-150"
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-answer-${index}`}
                          role="region"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: ORGANIC_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="pb-6 pr-0 sm:pr-10 text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Final Callout — Honest Coming Soon Band */}
      <section className="py-20 sm:py-24 border-t border-[var(--color-border)]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <FadeInUp>
            <div className="bg-[var(--color-ink)] text-white rounded-2xl px-6 py-10 sm:px-14 sm:py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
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

              <div className="w-full sm:w-auto shrink-0">
                <Link
                  href="/contact"
                  className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-3.5 text-[14px] font-medium text-[var(--color-ink)] bg-white rounded-lg hover:bg-[#F5EFE8] transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0"
                >
                  <span>Contact Us</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>
    </div>
  );
}
