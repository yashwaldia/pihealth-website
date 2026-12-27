'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import {
  CountUpNumber,
  FadeInUp,
  MaskedReveal,
  ORGANIC_EASE,
  StaggerGrid,
  StaggerItem,
} from '@/components/MotionPrimitives';
import {
  DAILY_VITALS,
  FITCALC_GROUPS,
  HOW_WE_MEASURE_STEPS,
  PATHOLOGY_PANELS,
  RADIOLOGY_GROUPS,
  REPO_SUMMARY_STATS,
  SYMPTOM_SYSTEMS,
  WELLNESS_PROGRAMS,
} from '@/lib/healthMetricsData';
import editorialLabPrecision from '@/src/assets/images/editorial_lab_precision_1798348645998.jpg';

type CategoryFilter =
  | 'all'
  | 'vitals'
  | 'labs'
  | 'radiology'
  | 'fitcalc'
  | 'wellness'
  | 'symptoms';

const filters: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'vitals', label: 'Daily Vitals' },
  { id: 'labs', label: 'Lab Panels' },
  { id: 'radiology', label: 'Radiology' },
  { id: 'fitcalc', label: 'FitCalc' },
  { id: 'wellness', label: 'Wellness' },
  { id: 'symptoms', label: 'Symptoms' },
];

export default function WhatWeMeasurePage() {
  const [filter, setFilter] = useState<CategoryFilter>('all');

  const show = (section: Exclude<CategoryFilter, 'all'>) =>
    filter === 'all' || filter === section;

  return (
    <div className="bg-[var(--color-background)] text-[var(--color-ink)] min-h-screen">
      {/* Clean Minimalist Hero with Warm Radial Wash */}
      <section className="relative overflow-hidden border-b border-[var(--color-border)]">
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_78%_58%_at_50%_-10%,rgba(255,244,232,0.92)_0%,rgba(251,249,246,0)_72%)]" />
          <div className="absolute -top-24 right-[-6%] w-[460px] h-[460px] sm:w-[600px] sm:h-[600px] rounded-full bg-[radial-gradient(circle,rgba(239,128,94,0.12)_0%,rgba(239,128,94,0)_68%)]" />
          <div className="absolute inset-0 bg-architectural-grid mask-radial-fade opacity-75" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[var(--color-background)] to-transparent" />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 pt-16 pb-16 sm:pt-24 sm:pb-20">
          <div className="max-w-3xl">
            <FadeInUp immediate delay={0.04} offset={10}>
              <div className="flex flex-wrap items-center gap-2 text-[13px] text-[var(--color-ink-muted)] mb-5">
                <span className="text-[var(--color-primary)] font-medium">Reference</span>
                <span aria-hidden="true">/</span>
                <span>Inside the Pi Health mobile app</span>
              </div>
            </FadeInUp>

            <h1 className="text-[clamp(2.2rem,4.4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--color-ink)] text-balance mb-5">
              <MaskedReveal delay={0.08}>
                <span className="block">What we measure,</span>
              </MaskedReveal>
              <MaskedReveal delay={0.18}>
                <span className="block">and how it works.</span>
              </MaskedReveal>
            </h1>

            <FadeInUp immediate delay={0.28} offset={14}>
              <p className="text-[16px] sm:text-[18px] leading-[1.65] text-[var(--color-ink-secondary)] max-w-2xl">
                A transparent index of the daily vitals, pathology panels, imaging studies, FitCalc formulas, wellness programs, and symptom categories built into Pi Health.
              </p>
            </FadeInUp>
          </div>

          {/* Repo-Verified Summary Strip */}
          <div className="mt-12 pt-8 border-t border-[var(--color-border)] grid grid-cols-2 lg:grid-cols-4 gap-8">
            {REPO_SUMMARY_STATS.map((stat, i) => (
              <FadeInUp key={stat.label} delay={0.06 * i} offset={12}>
                <p
                  className="text-[28px] sm:text-[32px] font-semibold text-[var(--color-ink)] tracking-tight leading-none"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  <CountUpNumber value={stat.value} suffix={stat.suffix} duration={0.9} />
                </p>
                <p className="text-[13px] leading-[1.5] text-[var(--color-ink-secondary)] mt-2 max-w-[220px]">
                  {stat.label}
                </p>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Gliding Filter Bar */}
      <div className="sticky top-16 z-30 bg-[var(--color-background)]/94 backdrop-blur-md border-b border-[var(--color-border)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {filters.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`relative isolate px-3.5 py-1.5 text-[13px] font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active
                    ? 'text-white'
                    : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="measure-filter-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    className="absolute inset-0 bg-[var(--color-ink)] rounded-lg z-0"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 sm:py-20 space-y-16 sm:space-y-24">
        <AnimatePresence mode="popLayout">
          {/* 01. Daily Vitals */}
          {show('vitals') && (
            <motion.section
              key="section-vitals"
              id="daily-vitals"
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: ORGANIC_EASE }}
              className="scroll-mt-36"
            >
              <div className="max-w-2xl mb-10">
                <p
                  className="text-[12px] text-[var(--color-primary)] mb-2"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  01 · Core Tracking
                </p>
                <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.025em] text-[var(--color-ink)] mb-3">
                  Daily Vitals
                </h2>
                <p className="text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
                  Six core physiological markers recorded quickly with timestamps, trends, and status awareness.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--color-border)] border border-[var(--color-border)] rounded-xl overflow-hidden">
                {DAILY_VITALS.map((vital) => (
                  <div
                    key={vital.name}
                    className="bg-[var(--color-surface)] p-6 hover:bg-[var(--color-app-canvas)]/45 transition-colors duration-150"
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
                    <p className="text-[14px] leading-[1.6] text-[var(--color-ink-secondary)] mb-3">
                      {vital.focus}
                    </p>
                    <p className="text-[12px] text-[var(--color-ink-muted)] pt-3 border-t border-[var(--color-border)]">
                      {vital.method}
                    </p>
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {/* 02. Pathology Lab Panels */}
          {show('labs') && (
            <motion.section
              key="section-labs"
              id="lab-panels"
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: ORGANIC_EASE }}
              className="scroll-mt-36"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-10">
                <div className="lg:col-span-7">
                  <p
                    className="text-[12px] text-[var(--color-primary)] mb-2"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    02 · Pathology Directory
                  </p>
                  <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.025em] text-[var(--color-ink)] mb-3">
                    Lab Panels &amp; Report Comparison
                  </h2>
                  <p className="text-[15px] leading-[1.65] text-[var(--color-ink-secondary)] max-w-xl">
                    Eight standard pathology panels supported in the Health Library and AI report analyzer. Compare results across test dates to spot gradual shifts rather than reading isolated PDFs.
                  </p>
                </div>
                <div className="lg:col-span-5 relative aspect-[16/9] rounded-xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface-subtle)]">
                  <Image
                    src={editorialLabPrecision}
                    alt="Laboratory glass slides and frosted vials arranged on pale stone"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--color-border)] border border-[var(--color-border)] rounded-xl overflow-hidden">
                {PATHOLOGY_PANELS.map((panel) => (
                  <div
                    key={panel.code}
                    className="bg-[var(--color-surface)] p-6 hover:bg-[var(--color-app-canvas)]/45 transition-colors duration-150"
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
              </div>
            </motion.section>
          )}

          {/* 03. Radiology & Imaging */}
          {show('radiology') && (
            <motion.section
              key="section-radiology"
              id="radiology"
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: ORGANIC_EASE }}
              className="scroll-mt-36"
            >
              <div className="max-w-2xl mb-10">
                <p
                  className="text-[12px] text-[var(--color-primary)] mb-2"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  03 · Diagnostic Imaging
                </p>
                <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.025em] text-[var(--color-ink)] mb-3">
                  25 Radiology &amp; Scan Studies
                </h2>
                <p className="text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
                  Reference guidance and AI-assisted report summarization organized by imaging modality.
                </p>
              </div>

              <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                {RADIOLOGY_GROUPS.map((group) => (
                  <div
                    key={group.modality}
                    className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
                  >
                    <div className="md:col-span-4 flex items-baseline gap-3">
                      <h3 className="text-[16px] font-semibold text-[var(--color-ink)]">
                        {group.modality}
                      </h3>
                      <span
                        className="text-[12px] text-[var(--color-ink-muted)] tabular-nums"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {group.count}
                      </span>
                    </div>
                    <p className="md:col-span-8 text-[14px] leading-[1.85] text-[var(--color-ink-secondary)]">
                      {group.studies.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {/* 04. FitCalc & Biohacking */}
          {show('fitcalc') && (
            <motion.section
              key="section-fitcalc"
              id="fitcalc"
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: ORGANIC_EASE }}
              className="scroll-mt-36"
            >
              <div className="max-w-2xl mb-10">
                <p
                  className="text-[12px] text-[var(--color-primary)] mb-2"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  04 · Deterministic Calculators
                </p>
                <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.025em] text-[var(--color-ink)] mb-3">
                  19 FitCalc &amp; Biohacking Metrics
                </h2>
                <p className="text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
                  Calculated locally using consistent formulas across fitness, cardio, daily nutrition, sleep, and recovery.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {FITCALC_GROUPS.map((group) => (
                  <div
                    key={group.id}
                    className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl overflow-hidden"
                  >
                    <div className="px-6 py-5 border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)]/50">
                      <h3 className="text-[17px] font-semibold text-[var(--color-ink)]">
                        {group.title}
                      </h3>
                      <p className="text-[13px] text-[var(--color-ink-secondary)] mt-1">
                        {group.subtitle}
                      </p>
                    </div>
                    <ul className="divide-y divide-[var(--color-border)]">
                      {group.metrics.map((metric) => (
                        <li
                          key={metric.name}
                          className="px-5 sm:px-6 py-3.5 flex flex-col sm:grid sm:grid-cols-12 gap-1 sm:gap-3 items-baseline"
                        >
                          <span className="sm:col-span-5 text-[14px] font-medium text-[var(--color-ink)]">
                            {metric.name}
                          </span>
                          <span className="sm:col-span-7 text-[13px] leading-relaxed text-[var(--color-ink-secondary)]">
                            {metric.detail}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {/* 05. Guided Wellness Programs */}
          {show('wellness') && (
            <motion.section
              key="section-wellness"
              id="wellness"
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: ORGANIC_EASE }}
              className="scroll-mt-36"
            >
              <div className="max-w-2xl mb-10">
                <p
                  className="text-[12px] text-[var(--color-primary)] mb-2"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  05 · Guided Care
                </p>
                <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.025em] text-[var(--color-ink)] mb-3">
                  8 Wellness Programs
                </h2>
                <p className="text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
                  Structured daily checklists, warning signs, and status calculators spanning short 30-day resets through pregnancy and early childhood.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--color-border)] border border-[var(--color-border)] rounded-xl overflow-hidden">
                {WELLNESS_PROGRAMS.map((program) => (
                  <div
                    key={program.title}
                    className="bg-[var(--color-surface)] p-6 hover:bg-[var(--color-app-canvas)]/45 transition-colors duration-150"
                  >
                    <div className="flex items-baseline justify-between gap-2 mb-2">
                      <h3 className="text-[15px] font-semibold text-[var(--color-ink)]">
                        {program.title}
                      </h3>
                      <span
                        className="text-[11px] text-[var(--color-primary)] shrink-0"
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
              </div>
            </motion.section>
          )}

          {/* 06. Symptom Tracking */}
          {show('symptoms') && (
            <motion.section
              key="section-symptoms"
              id="symptoms"
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: ORGANIC_EASE }}
              className="scroll-mt-36"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5">
                  <p
                    className="text-[12px] text-[var(--color-primary)] mb-2"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    06 · Body-System Logging
                  </p>
                  <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.025em] text-[var(--color-ink)] mb-3">
                    15 Symptom Categories
                  </h2>
                  <p className="text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
                    Log symptoms by body region with severity ratings and notes, then review organized histories ahead of clinical appointments.
                  </p>
                </div>
                <div className="lg:col-span-7 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-5 sm:p-8">
                  <p className="text-[15px] leading-[2.05] text-[var(--color-ink)]">
                    {SYMPTOM_SYSTEMS.join(' · ')}
                  </p>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* How We Measure & Interpret Methodology */}
        <section className="pt-16 border-t border-[var(--color-border)]">
          <FadeInUp className="max-w-2xl mb-10">
            <p className="text-[13px] font-medium text-[var(--color-primary)] mb-2">
              Methodology
            </p>
            <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.025em] text-[var(--color-ink)] mb-3">
              How Pi Health calculates and interprets your data.
            </h2>
            <p className="text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
              Transparency matters when dealing with personal health records. We separate deterministic calculations from AI-assisted explanations.
            </p>
          </FadeInUp>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {HOW_WE_MEASURE_STEPS.map((item) => (
              <StaggerItem key={item.step}>
                <span
                  className="text-[13px] text-[var(--color-primary)] tabular-nums block mb-3"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {item.step}
                </span>
                <h3 className="text-[17px] font-semibold text-[var(--color-ink)] mb-2">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-[1.65] text-[var(--color-ink-secondary)]">
                  {item.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="mt-12 p-6 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[13px] leading-[1.65] text-[var(--color-ink-secondary)] max-w-2xl">
              <strong className="font-medium text-[var(--color-ink)]">Medical Notice:</strong> Pi Health is a personal tracking and informational tool, not a medical device. All calculators and AI summaries are for educational reference—always consult a qualified healthcare professional for diagnosis or treatment.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--color-ink)] hover:text-[var(--color-primary)] whitespace-nowrap shrink-0 transition-colors"
            >
              <span>Questions? Contact us</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
