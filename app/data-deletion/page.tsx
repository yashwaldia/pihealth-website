import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const sections = [
  { id: 'right-to-delete', label: 'Your Right to Delete' },
  { id: 'what-gets-deleted', label: 'What Gets Deleted' },
  { id: 'how-to-delete', label: 'How to Delete' },
  { id: 'timeline', label: 'Deletion Timeline' },
  { id: 'important-warnings', label: 'Before You Delete' },
  { id: 'privacy-assurance', label: 'Privacy Assurance' },
  { id: 'need-help', label: 'Need Help' },
];

export default function DataDeletionPage() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-ink)] min-h-screen">
      {/* Minimalist Document Header */}
      <section className="relative overflow-hidden border-b border-[var(--color-border)]">
        <div className="absolute inset-0 bg-architectural-grid mask-radial-fade pointer-events-none" aria-hidden="true" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 pt-16 pb-14 sm:pt-24 sm:pb-18">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-[13px] text-[var(--color-ink-muted)] mb-5">
              <span className="text-[var(--color-primary)] font-medium">Account &amp; Data</span>
              <span aria-hidden="true">/</span>
              <span>Permanent Removal Policy</span>
            </div>
            <h1 className="text-[32px] sm:text-[44px] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--color-ink)] text-balance mb-4">
              Data Deletion Policy
            </h1>
            <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[var(--color-ink-secondary)]">
              Your data, your choice. Delete your account and data anytime.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Document Body */}
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sticky Index */}
          <aside className="hidden lg:block lg:col-span-3">
            <nav aria-label="On this page" className="sticky top-24">
              <p className="text-[12px] font-medium text-[var(--color-ink-muted)] mb-4">
                Contents
              </p>
              <ul className="space-y-2.5 text-[13px] border-l border-[var(--color-border)] pl-4">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors duration-150 block"
                    >
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Main Prose */}
          <div className="lg:col-span-9 max-w-3xl divide-y divide-[var(--color-border)]">
            {/* Introduction */}
            <section id="right-to-delete" className="pb-12 scroll-mt-24">
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-4">
                Your Right to Delete
              </h2>
              <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.7] text-[var(--color-ink-secondary)]">
                <p>
                  At pi-health, we respect your right to control your personal data. You can request deletion of your account and all associated health information at any time, for any reason.
                </p>
                <p>
                  This page explains what data gets deleted, how to request deletion, and the timeline for complete data removal.
                </p>
              </div>
            </section>

            {/* What Gets Deleted */}
            <section id="what-gets-deleted" className="py-12 scroll-mt-24">
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-3">
                What Gets Deleted
              </h2>
              <p className="text-[15px] text-[var(--color-ink-secondary)] mb-6">
                When you delete your pi-health account, the following data is <strong className="font-medium text-[var(--color-ink)]">permanently removed</strong>:
              </p>

              <div className="grid sm:grid-cols-2 gap-px bg-[var(--color-border)] border border-[var(--color-border)] rounded-xl overflow-hidden">
                {[
                  {
                    title: 'Account Information',
                    items: [
                      'Email address and phone number',
                      'Display name and profile photo',
                      'Login credentials and authentication tokens',
                      'Push notification tokens',
                    ],
                  },
                  {
                    title: 'All Health Data',
                    items: [
                      'Vitals records (BP, heart rate, blood sugar, etc.)',
                      'Medication lists and schedules',
                      'Lab reports and test results',
                      'Symptom logs and health notes',
                      'Pregnancy and child health tracking data',
                      'Nutrition logs and meal histories',
                      'Wellness program progress and goals',
                    ],
                  },
                  {
                    title: 'Uploaded Files & Images',
                    items: [
                      'Prescription photos and scanned documents',
                      'Lab report images and PDF files',
                      'Radiology scans and medical imaging',
                      'Food photos and nutrition images',
                      'Profile photos',
                    ],
                  },
                  {
                    title: 'AI Analysis & Insights',
                    items: [
                      'All AI-generated health insights and reports',
                      'Medication extraction results',
                      'Lab report analysis summaries',
                      'Nutrition analysis data',
                      'Health trend predictions',
                    ],
                  },
                ].map((category) => (
                  <div key={category.title} className="bg-[var(--color-surface)] p-6">
                    <h3 className="text-[16px] font-semibold text-[var(--color-ink)] mb-3.5">
                      {category.title}
                    </h3>
                    <ul className="space-y-2 text-[14px] leading-[1.6] text-[var(--color-ink-secondary)]">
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

            {/* How to Delete */}
            <section id="how-to-delete" className="py-12 scroll-mt-24">
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-8">
                How to Delete Your Account
              </h2>

              <div className="space-y-10">
                {/* Method 1 */}
                <div>
                  <h3 className="text-[17px] font-semibold text-[var(--color-ink)] mb-5">
                    Method 1: Delete from the App
                  </h3>
                  <ol className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                    {[
                      { step: '01', title: 'Open pi-health App', desc: 'Launch the app on your Android device' },
                      { step: '02', title: 'Go to Profile Settings', desc: 'Tap on your profile icon → Settings' },
                      { step: '03', title: 'Select "Delete Account"', desc: 'Scroll down and tap "Delete Account" button' },
                      { step: '04', title: 'Confirm Deletion', desc: 'Read the warning, type "DELETE" to confirm, and tap "Permanently Delete"' },
                    ].map((item) => (
                      <li key={item.step} className="py-4 grid sm:grid-cols-12 gap-2 sm:gap-4 items-baseline">
                        <span
                          className="sm:col-span-2 text-[13px] text-[var(--color-ink-muted)] tabular-nums"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {item.step}
                        </span>
                        <div className="sm:col-span-10">
                          <p className="text-[15px] font-medium text-[var(--color-ink)]">{item.title}</p>
                          <p className="text-[14px] text-[var(--color-ink-secondary)] mt-0.5">{item.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Method 2 */}
                <div>
                  <h3 className="text-[17px] font-semibold text-[var(--color-ink)] mb-2">
                    Method 2: Email Request
                  </h3>
                  <p className="text-[15px] text-[var(--color-ink-secondary)] mb-5">
                    If you&apos;re unable to access the app, you can request account deletion via email:
                  </p>

                  <ol className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                    {[
                      { step: '01', title: 'Send Email', desc: 'Email us from your registered email address:' },
                      {
                        step: '02',
                        title: 'Include Required Information',
                        desc: 'Subject: "Account Deletion Request" | Body: Include your registered email and phone number (for verification)',
                      },
                      {
                        step: '03',
                        title: "We'll Confirm & Process",
                        desc: "We'll verify your identity and process your deletion request within 7 days",
                      },
                    ].map((item, i) => (
                      <li key={item.step} className="py-4 grid sm:grid-cols-12 gap-2 sm:gap-4 items-baseline">
                        <span
                          className="sm:col-span-2 text-[13px] text-[var(--color-ink-muted)] tabular-nums"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {item.step}
                        </span>
                        <div className="sm:col-span-10">
                          <p className="text-[15px] font-medium text-[var(--color-ink)]">{item.title}</p>
                          <p className="text-[14px] text-[var(--color-ink-secondary)] mt-0.5">{item.desc}</p>
                          {i === 0 && (
                            <a
                              href="mailto:narisnarender@gmail.com?subject=Account Deletion Request"
                              className="mt-3 inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium text-white bg-[var(--color-ink)] rounded-lg hover:bg-[#23262A] transition-colors duration-150 break-all"
                            >
                              <span>narisnarender@gmail.com</span>
                              <ArrowUpRight className="w-3.5 h-3.5 opacity-80 shrink-0" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </section>

            {/* Timeline */}
            <section id="timeline" className="py-12 scroll-mt-24">
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-6">
                Deletion Timeline
              </h2>

              <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl divide-y divide-[var(--color-border)] mb-5">
                <div className="p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                    <h3 className="text-[16px] font-semibold text-[var(--color-ink)]">
                      Immediate
                    </h3>
                    <span
                      className="text-[12px] text-[var(--color-primary)]"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      Within 24 hours
                    </span>
                  </div>
                  <ul className="space-y-2 text-[14px] text-[var(--color-ink-secondary)]">
                    {[
                      'Your account is deactivated and you cannot log in',
                      'Your data is no longer accessible in the app',
                      'Active sessions are terminated',
                    ].map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="text-[var(--color-primary)] select-none">&mdash;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                    <h3 className="text-[16px] font-semibold text-[var(--color-ink)]">
                      Complete Deletion
                    </h3>
                    <span
                      className="text-[12px] text-[var(--color-ink-muted)]"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      Within 30 days
                    </span>
                  </div>
                  <ul className="space-y-2 text-[14px] text-[var(--color-ink-secondary)]">
                    {[
                      'All data is permanently removed from Firebase Cloud servers',
                      'Uploaded files are deleted from Firebase Storage',
                      'Backups are purged from all systems',
                      'Third-party AI service data processing stops',
                    ].map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="text-[var(--color-primary)] select-none">&mdash;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="text-[13px] leading-[1.65] text-[var(--color-ink-muted)]">
                <strong className="font-medium text-[var(--color-ink-secondary)]">Note:</strong> We may retain minimal anonymized usage data for legal compliance and service improvement (e.g., aggregated statistics). This data cannot be linked back to you.
              </p>
            </section>

            {/* Important Warnings */}
            <section id="important-warnings" className="py-12 scroll-mt-24">
              <div className="p-6 sm:p-8 rounded-xl bg-[#FDF8F1] border border-[#EFE0C9]">
                <p className="text-[12px] font-medium text-[var(--color-status-warning)] mb-2">
                  Before You Delete Your Account
                </p>
                <h2 className="text-[20px] sm:text-[24px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-5">
                  Important: This Action is Permanent
                </h2>

                <ul className="space-y-3 text-[14px] leading-[1.65] text-[var(--color-ink-secondary)]">
                  {[
                    {
                      lead: 'Deletion is permanent and irreversible.',
                      rest: ' You cannot recover your data once deleted.',
                    },
                    {
                      lead: 'Export important data first.',
                      rest: ' Download any health reports or data you want to keep before deletion.',
                    },
                    {
                      lead: 'Active subscriptions are not refunded.',
                      rest: ' Cancel any paid features before deleting (if applicable in future).',
                    },
                    {
                      lead: 'You can create a new account later,',
                      rest: " but you'll start fresh with no previous data.",
                    },
                  ].map((item) => (
                    <li key={item.lead} className="flex gap-2.5">
                      <span className="text-[var(--color-status-warning)] select-none">&mdash;</span>
                      <span>
                        <strong className="font-medium text-[var(--color-ink)]">{item.lead}</strong>
                        {item.rest}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Privacy Assurance */}
            <section id="privacy-assurance" className="py-12 scroll-mt-24">
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-3">
                Your Privacy is Protected
              </h2>
              <p className="text-[15px] text-[var(--color-ink-secondary)] mb-5">
                We take data deletion seriously. When you request deletion:
              </p>

              <ul className="space-y-2.5 text-[15px] leading-[1.65] text-[var(--color-ink-secondary)] mb-6">
                {[
                  'We do not retain any personally identifiable information',
                  'We do not sell or share your data with third parties before or after deletion',
                  'We comply with GDPR, CCPA, and other data protection regulations',
                  'You will receive email confirmation once deletion is complete',
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-[var(--color-primary)] select-none">&mdash;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="text-[14px] text-[var(--color-ink-secondary)]">
                For complete details on how we handle your data, read our{' '}
                <Link
                  href="/privacy"
                  className="text-[var(--color-ink)] underline underline-offset-4 decoration-[var(--color-border-strong)] hover:decoration-[var(--color-ink)] font-medium transition-colors"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </section>

            {/* Need Help */}
            <section id="need-help" className="pt-12 scroll-mt-24">
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-3">
                Need Help with Account Deletion?
              </h2>
              <p className="text-[15px] leading-[1.65] text-[var(--color-ink-secondary)] mb-5">
                If you encounter any issues or have questions about data deletion, contact us:
              </p>
              <a
                href="mailto:narisnarender@gmail.com?subject=Data Deletion Help"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-medium text-white bg-[var(--color-ink)] rounded-lg hover:bg-[#23262A] transition-colors duration-150"
              >
                <span>Contact Support</span>
                <ArrowUpRight className="w-4 h-4 opacity-80" aria-hidden="true" />
              </a>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
