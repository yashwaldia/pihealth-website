'use client';

import { ArrowUpRight, Plus } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ORGANIC_EASE } from '@/components/MotionPrimitives';

const helpCategories = [
  {
    title: 'General Support',
    items: [
      'Account setup and login issues',
      'Feature questions and how-tos',
      'Data syncing problems',
      'App navigation help',
    ],
  },
  {
    title: 'Bug Reports',
    items: [
      'App crashes or freezes',
      'Features not working properly',
      'AI analysis errors',
      'Upload or sync failures',
    ],
  },
  {
    title: 'Feature Requests',
    items: [
      'New feature suggestions',
      'UI/UX improvements',
      'Integration requests',
      'Wellness module ideas',
    ],
  },
  {
    title: 'Privacy & Security',
    items: [
      'Privacy policy questions',
      'Data deletion requests',
      'Account security concerns',
      'Data export requests',
    ],
  },
];

const faqs = [
  {
    question: 'Is pi-health free to use?',
    answer:
      'Yes! pi-health is completely free to download and use. All core features including vitals tracking, medication management, AI analysis, and wellness programs are available at no cost.',
  },
  {
    question: 'How secure is my health data?',
    answer:
      'Your health data is stored securely on Firebase Cloud with enterprise-grade encryption. Only you can access your data. We never sell your information to third parties.',
    link: { href: '/privacy', label: 'Privacy Policy', prefix: 'Read our ', suffix: ' for complete details.' },
  },
  {
    question: 'Can I export my health data?',
    answer:
      'Yes! You can export your health reports as PDF files directly from the app. For complete data export requests, contact us at narisnarender@gmail.com.',
  },
  {
    question: 'How do I delete my account?',
    answer:
      'You can delete your account anytime through the app settings or by contacting us.',
    link: { href: '/data-deletion', label: 'Data Deletion Policy', prefix: 'See our ', suffix: ' for step-by-step instructions.' },
  },
  {
    question: 'Is the AI analysis accurate?',
    answer:
      "Our AI uses Google Gemini to provide health insights, but it's for informational purposes only and not a substitute for professional medical advice. Always consult a healthcare provider for medical decisions.",
  },
  {
    question: 'Which platforms does pi-health support?',
    answer:
      'Pi Health is currently in development and will be available on Android soon. iOS support is planned for future releases.',
  },
];

const contactChecklist = [
  { label: 'Your registered email address', desc: 'The one used to create your account' },
  { label: 'Device information', desc: 'Android version, device model' },
  { label: 'App version', desc: 'Found in Settings → About' },
  { label: 'Detailed description', desc: 'Of your issue or question' },
  { label: 'Screenshots', desc: 'If reporting a bug or UI issue' },
  { label: 'Steps to reproduce', desc: 'For technical issues' },
];

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-[var(--color-background)] text-[var(--color-ink)] min-h-screen">
      {/* Minimalist Page Header */}
      <section className="relative overflow-hidden border-b border-[var(--color-border)]">
        <div className="absolute inset-0 bg-architectural-grid mask-radial-fade pointer-events-none" aria-hidden="true" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 pt-16 pb-14 sm:pt-24 sm:pb-18">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-[13px] text-[var(--color-ink-muted)] mb-5">
              <span className="text-[var(--color-primary)] font-medium">Support</span>
              <span aria-hidden="true">/</span>
              <span>Response within 24&ndash;48 hours</span>
            </div>
            <h1 className="text-[32px] sm:text-[44px] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--color-ink)] text-balance mb-4">
              Contact Us
            </h1>
            <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[var(--color-ink-secondary)]">
              We&apos;re here to help. Get in touch with the pi-health team.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-20">
        {/* Direct Support */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-3">
              Get in Touch
            </h2>
            <p className="text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
              Have questions, feedback, or need support? Send us an email and we&apos;ll get back to you within 24&ndash;48 hours.
            </p>
          </div>

          <div className="lg:col-span-8 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl divide-y divide-[var(--color-border)]">
            <div className="p-5 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-6">
              <div className="min-w-0">
                <p className="text-[13px] text-[var(--color-ink-muted)] mb-1">Email Support</p>
                <p className="text-[17px] sm:text-[18px] font-semibold text-[var(--color-ink)] break-all">
                  narisnarender@gmail.com
                </p>
              </div>
              <a
                href="mailto:narisnarender@gmail.com"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-5 py-2.5 text-[14px] font-medium text-white bg-[var(--color-ink)] rounded-lg hover:bg-[#23262A] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Send Email</span>
                <ArrowUpRight className="w-4 h-4 opacity-80" aria-hidden="true" />
              </a>
            </div>
            <div className="p-6 sm:px-8 bg-[var(--color-surface-subtle)]/60 text-[14px] leading-[1.65] text-[var(--color-ink-secondary)]">
              <strong className="font-medium text-[var(--color-ink)]">Response Time:</strong> We typically respond within 24&ndash;48 hours during business days. For urgent technical issues, please include &ldquo;URGENT&rdquo; in your subject line.
            </div>
          </div>
        </section>

        {/* What Can We Help With */}
        <section className="pt-16 border-t border-[var(--color-border)] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-3">
              What Can We Help With?
            </h2>
            <p className="text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
              Reach out for technical issues, privacy requests, or suggestions for future updates.
            </p>
          </div>

          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-px bg-[var(--color-border)] border border-[var(--color-border)] rounded-xl overflow-hidden">
            {helpCategories.map((category) => (
              <div key={category.title} className="bg-[var(--color-surface)] p-6">
                <h3 className="text-[16px] font-semibold text-[var(--color-ink)] mb-3.5">
                  {category.title}
                </h3>
                <ul className="space-y-2 text-[14px] text-[var(--color-ink-secondary)]">
                  {category.items.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="text-[var(--color-primary)] select-none">&mdash;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="pt-16 border-t border-[var(--color-border)] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
              Quick answers to common questions about Pi Health.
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
                    className="w-full py-5 flex items-center justify-between gap-6 text-left group"
                    aria-expanded={isOpen}
                    aria-controls={`contact-faq-${index}`}
                  >
                    <span className="text-[15px] sm:text-[16px] font-medium text-[var(--color-ink)] group-hover:text-[var(--color-primary)] transition-colors duration-150">
                      {faq.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.22, ease: ORGANIC_EASE }}
                      className="shrink-0 text-[var(--color-ink-muted)] group-hover:text-[var(--color-ink)]"
                    >
                      <Plus className="w-4 h-4" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`contact-faq-${index}`}
                        role="region"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: ORGANIC_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pb-5 pr-0 sm:pr-8 text-[14px] sm:text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
                          {faq.answer}
                          {faq.link && (
                            <span>
                              {' '}
                              {faq.link.prefix}
                              <Link
                                href={faq.link.href}
                                className="text-[var(--color-ink)] underline underline-offset-4 decoration-[var(--color-border-strong)] hover:decoration-[var(--color-ink)] font-medium transition-colors"
                              >
                                {faq.link.label}
                              </Link>
                              {faq.link.suffix}
                            </span>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* Before You Contact Us */}
        <section className="pt-16 border-t border-[var(--color-border)] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-3">
              Before You Contact Us
            </h2>
            <p className="text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
              To help us assist you faster, please include the following in your email:
            </p>
          </div>

          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-px bg-[var(--color-border)] border border-[var(--color-border)] rounded-xl overflow-hidden">
            {contactChecklist.map((item) => (
              <div key={item.label} className="bg-[var(--color-surface)] p-5">
                <p className="text-[14px] font-medium text-[var(--color-ink)]">{item.label}</p>
                <p className="text-[13px] text-[var(--color-ink-secondary)] mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Feedback & Emergency Notice */}
        <section className="pt-16 border-t border-[var(--color-border)] grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
            <h2 className="text-[18px] font-semibold text-[var(--color-ink)] mb-3">
              Your Feedback Matters
            </h2>
            <p className="text-[14px] leading-[1.7] text-[var(--color-ink-secondary)] mb-3">
              We&apos;re constantly improving pi-health based on user feedback. Your suggestions help us build better features and improve your health tracking experience.
            </p>
            <p className="text-[14px] leading-[1.7] text-[var(--color-ink-secondary)]">
              Whether it&apos;s a feature request, bug report, or just a kind word, we read every message and appreciate your input. Thank you for being part of the pi-health community.
            </p>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 rounded-xl bg-[#FDF4F3] border border-[#F3D1CE]">
            <h2 className="text-[18px] font-semibold text-[var(--color-status-error)] mb-3">
              Medical Emergency? Do Not Email Us
            </h2>
            <p className="text-[14px] leading-[1.7] text-[var(--color-ink-secondary)]">
              If you are experiencing a medical emergency, <strong className="font-medium text-[var(--color-ink)]">do not contact us via email</strong>. Immediately call emergency services (911, 108, or your local emergency number) or visit the nearest hospital emergency room.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
