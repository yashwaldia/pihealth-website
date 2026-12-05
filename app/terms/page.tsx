import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const sections = [
  { id: 'agreement', label: 'Agreement to Terms' },
  { id: 'eligibility', label: 'Eligibility' },
  { id: 'medical-disclaimer', label: 'Medical Disclaimer' },
  { id: 'usage', label: 'Permitted & Prohibited Use' },
  { id: 'ownership', label: 'User Content & Ownership' },
  { id: 'ai-features', label: 'AI-Powered Features' },
  { id: 'privacy', label: 'Privacy & Data Protection' },
  { id: 'liability', label: 'Limitation of Liability' },
  { id: 'indemnification', label: 'Indemnification' },
  { id: 'governing-law', label: 'Governing Law' },
  { id: 'contact', label: 'Contact Information' },
];

export default function TermsPage() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-ink)] min-h-screen">
      {/* Minimalist Document Header */}
      <section className="relative overflow-hidden border-b border-[var(--color-border)]">
        <div className="absolute inset-0 bg-architectural-grid mask-radial-fade pointer-events-none" aria-hidden="true" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 pt-16 pb-14 sm:pt-24 sm:pb-18">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-[13px] text-[var(--color-ink-muted)] mb-5">
              <span className="text-[var(--color-primary)] font-medium">Legal</span>
              <span aria-hidden="true">/</span>
              <span style={{ fontFamily: 'var(--font-mono)' }}>Last Updated: January 5, 2026</span>
            </div>
            <h1 className="text-[32px] sm:text-[44px] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--color-ink)] text-balance mb-4">
              Terms of Service
            </h1>
            <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[var(--color-ink-secondary)]">
              Please read these terms carefully before using pi-health.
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
            {/* Agreement to Terms */}
            <section id="agreement" className="pb-12 scroll-mt-24">
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-4">
                Agreement to Terms
              </h2>
              <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[var(--color-ink-secondary)] mb-5">
                These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of the pi-health mobile application (&ldquo;App,&rdquo; &ldquo;Service,&rdquo; &ldquo;we,&rdquo; or &ldquo;our&rdquo;). By downloading, installing, or using pi-health, you agree to be bound by these Terms.
              </p>
              <div className="p-5 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border)]">
                <p className="text-[15px] font-medium text-[var(--color-ink)]">
                  If you do not agree to these Terms, do not use the App.
                </p>
              </div>
            </section>

            {/* Eligibility */}
            <section id="eligibility" className="py-12 scroll-mt-24">
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-5">
                Eligibility
              </h2>
              <ul className="space-y-3 text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
                {[
                  'You must be at least 13 years old to create an account and use pi-health',
                  'If you are under 18, you must have parental or guardian consent to use the App',
                  'You must provide accurate and complete information during registration',
                  'You are responsible for maintaining the confidentiality of your account credentials',
                  'You agree to notify us immediately of any unauthorized access to your account',
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-[var(--color-primary)] select-none">&mdash;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Medical Disclaimer */}
            <section id="medical-disclaimer" className="py-12 scroll-mt-24">
              <div className="p-6 sm:p-8 rounded-xl bg-[#FDF4F3] border border-[#F3D1CE]">
                <p className="text-[12px] font-medium text-[var(--color-status-error)] mb-2">
                  Medical Disclaimer
                </p>
                <h2 className="text-[20px] sm:text-[24px] font-semibold tracking-[-0.02em] text-[var(--color-status-error)] mb-3">
                  IMPORTANT: pi-health is NOT a Medical Device
                </h2>
                <p className="text-[15px] leading-[1.65] text-[var(--color-ink-secondary)] mb-6">
                  pi-health is a <strong className="font-medium text-[var(--color-ink)]">personal health tracking tool</strong> designed for informational and wellness purposes only.
                </p>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-[15px] font-semibold text-[var(--color-ink)] mb-3">
                      It is NOT:
                    </h3>
                    <ul className="grid sm:grid-cols-2 gap-2.5 text-[14px] text-[var(--color-ink-secondary)]">
                      {[
                        'A substitute for professional medical advice',
                        'A medical device approved by any authority',
                        'Intended to diagnose or treat diseases',
                        'A replacement for doctor visits',
                        'HIPAA-compliant for healthcare settings',
                      ].map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span className="text-[var(--color-status-error)] select-none">&times;</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-[#F3D1CE]">
                    <h3 className="text-[15px] font-semibold text-[var(--color-ink)] mb-3">
                      You acknowledge and agree that:
                    </h3>
                    <ul className="space-y-2 text-[14px] leading-[1.6] text-[var(--color-ink-secondary)]">
                      {[
                        'All AI-generated insights are for informational purposes only',
                        'You should always consult a qualified healthcare professional before making any medical decisions',
                        "You use the App's health tracking and AI features at your own risk",
                        'We are not responsible for any health outcomes resulting from your use of the App',
                        'In case of medical emergency, immediately call emergency services (911, 108, etc.)',
                      ].map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span className="text-[var(--color-status-error)] select-none">&mdash;</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-[#F3D1CE]">
                    <p className="text-[14px] font-semibold text-[var(--color-status-error)] mb-1.5">
                      Never Delay or Ignore Medical Advice
                    </p>
                    <p className="text-[14px] leading-[1.65] text-[var(--color-ink-secondary)]">
                      Never disregard professional medical advice or delay seeking medical treatment because of information provided by pi-health. Always seek the advice of your physician or other qualified healthcare provider with any questions regarding a medical condition.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Permitted & Prohibited Use */}
            <section id="usage" className="py-12 scroll-mt-24">
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-8">
                Acceptable Use
              </h2>

              <div className="grid md:grid-cols-2 gap-px bg-[var(--color-border)] border border-[var(--color-border)] rounded-xl overflow-hidden">
                <div className="bg-[var(--color-surface)] p-6">
                  <h3 className="text-[16px] font-semibold text-[var(--color-primary)] mb-2">
                    Permitted Use
                  </h3>
                  <p className="text-[14px] text-[var(--color-ink-secondary)] mb-4">
                    You may use pi-health for:
                  </p>
                  <ul className="space-y-2.5 text-[14px] leading-[1.6] text-[var(--color-ink-secondary)]">
                    {[
                      'Personal health tracking and wellness monitoring',
                      'Recording vital signs, medications, and health metrics',
                      'Uploading and storing personal medical documents',
                      'Tracking pregnancy, child health, and family wellness',
                      'Using AI features to analyze your own health data',
                      'Setting medication reminders and health goals',
                    ].map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="text-[var(--color-primary)] select-none">&mdash;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[var(--color-surface)] p-6">
                  <h3 className="text-[16px] font-semibold text-[var(--color-status-error)] mb-2">
                    Prohibited Use
                  </h3>
                  <p className="text-[14px] text-[var(--color-ink-secondary)] mb-4">
                    You agree NOT to:
                  </p>
                  <ul className="space-y-2.5 text-[14px] leading-[1.6] text-[var(--color-ink-secondary)]">
                    {[
                      'Use the App for illegal or unauthorized purposes',
                      'Upload false or fraudulent health information',
                      'Impersonate another person or entity',
                      'Share your account credentials with others',
                      'Reverse engineer or hack the App',
                      'Use automated systems (bots, scrapers)',
                      'Upload viruses or malicious code',
                      'Violate applicable laws or regulations',
                      'Use commercially without permission',
                      'Store PHI if subject to HIPAA',
                    ].map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="text-[var(--color-status-error)] select-none">&times;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* User Content & Data Ownership */}
            <section id="ownership" className="py-12 scroll-mt-24">
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-8">
                User Content &amp; Data Ownership
              </h2>

              <div className="space-y-8">
                <div>
                  <h3 className="text-[17px] font-semibold text-[var(--color-ink)] mb-2">
                    Your Data Belongs to You
                  </h3>
                  <p className="text-[15px] leading-[1.7] text-[var(--color-ink-secondary)]">
                    You retain all ownership rights to the health data, images, and content you upload to pi-health. We do not claim ownership of your personal information or medical records.
                  </p>
                </div>

                <div>
                  <h3 className="text-[17px] font-semibold text-[var(--color-ink)] mb-2">
                    License Grant
                  </h3>
                  <p className="text-[15px] text-[var(--color-ink-secondary)] mb-3">
                    By uploading content to the App, you grant us a limited license to:
                  </p>
                  <ul className="space-y-2.5 text-[14px] leading-[1.65] text-[var(--color-ink-secondary)] mb-3">
                    {[
                      'Store your data on Firebase Cloud servers',
                      'Process your images and data using Google Gemini AI for analysis',
                      'Display your data back to you within the App',
                      'Backup your data for service reliability',
                    ].map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="text-[var(--color-primary)] select-none">&mdash;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-[14px] font-medium text-[var(--color-primary)]">
                    This license ends when you delete your content or account.
                  </p>
                </div>

                <div>
                  <h3 className="text-[17px] font-semibold text-[var(--color-ink)] mb-2">
                    Content Responsibility
                  </h3>
                  <p className="text-[15px] leading-[1.7] text-[var(--color-ink-secondary)]">
                    You are solely responsible for the accuracy and legality of the content you upload. You must have the right to upload any images or documents you submit to the App.
                  </p>
                </div>
              </div>
            </section>

            {/* AI-Powered Features */}
            <section id="ai-features" className="py-12 scroll-mt-24">
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-3">
                AI-Powered Features
              </h2>
              <p className="text-[15px] text-[var(--color-ink-secondary)] mb-6">
                pi-health uses Google Gemini AI to provide health insights. You acknowledge that:
              </p>

              <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                {[
                  {
                    title: 'AI is Not Perfect',
                    desc: 'AI analysis may contain errors, inaccuracies, or incomplete information. Always verify important health information with a healthcare professional.',
                  },
                  {
                    title: 'No Medical Advice',
                    desc: 'AI-generated insights do not constitute medical advice, diagnosis, or treatment recommendations.',
                  },
                  {
                    title: 'Third-Party Processing',
                    desc: "Your images and data are sent to Google's servers for AI processing. Google's privacy policy applies to this processing.",
                  },
                  {
                    title: 'Availability',
                    desc: 'AI features depend on third-party services and may be temporarily unavailable due to technical issues.',
                  },
                  {
                    title: 'Changes',
                    desc: 'We may modify, suspend, or discontinue AI features at any time without notice.',
                  },
                ].map((item) => (
                  <div key={item.title} className="py-4 grid sm:grid-cols-12 gap-2 sm:gap-6">
                    <h3 className="sm:col-span-4 text-[15px] font-medium text-[var(--color-ink)]">
                      {item.title}
                    </h3>
                    <p className="sm:col-span-8 text-[14px] leading-[1.65] text-[var(--color-ink-secondary)]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Privacy & Data Protection */}
            <section id="privacy" className="py-12 scroll-mt-24">
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-4">
                Privacy &amp; Data Protection
              </h2>
              <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.7] text-[var(--color-ink-secondary)]">
                <p>
                  Your privacy is important to us. Our collection and use of your personal and health information is governed by our{' '}
                  <Link
                    href="/privacy"
                    className="text-[var(--color-ink)] underline underline-offset-4 decoration-[var(--color-border-strong)] hover:decoration-[var(--color-ink)] font-medium transition-colors"
                  >
                    Privacy Policy
                  </Link>
                  , which is incorporated into these Terms by reference.
                </p>
                <p>
                  By using pi-health, you consent to the data practices described in our Privacy Policy.
                </p>
              </div>
            </section>

            {/* Limitation of Liability */}
            <section id="liability" className="py-12 scroll-mt-24">
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-4">
                Limitation of Liability
              </h2>
              <p className="text-[14px] font-semibold text-[var(--color-ink)] mb-5">
                TO THE MAXIMUM EXTENT PERMITTED BY LAW:
              </p>
              <ol className="space-y-3.5 text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
                {[
                  'The App is provided "AS IS" and "AS AVAILABLE" without warranties of any kind, express or implied',
                  'We do not guarantee the accuracy, reliability, or completeness of any health information or AI insights',
                  'We are not liable for any health-related decisions or outcomes resulting from your use of the App',
                  'We are not responsible for any data loss, service interruptions, or technical failures',
                  'Our total liability to you for any claims arising from your use of the App shall not exceed the amount you paid to us (if any) in the past 12 months',
                  'We are not liable for indirect, incidental, consequential, or punitive damages',
                ].map((item, i) => (
                  <li key={item} className="flex gap-3.5">
                    <span
                      className="text-[13px] text-[var(--color-ink-muted)] tabular-nums pt-0.5 shrink-0"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      0{i + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* Indemnification */}
            <section id="indemnification" className="py-12 scroll-mt-24">
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-4">
                Indemnification
              </h2>
              <p className="text-[15px] leading-[1.7] text-[var(--color-ink-secondary)] mb-4">
                You agree to indemnify, defend, and hold harmless pi-health and its affiliates from any claims, damages, losses, liabilities, and expenses (including legal fees) arising from:
              </p>
              <ul className="space-y-2.5 text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
                {[
                  'Your violation of these Terms',
                  'Your use or misuse of the App',
                  'Your violation of any third-party rights',
                  'Any content you upload to the App',
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-[var(--color-primary)] select-none">&mdash;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Governing Law */}
            <section id="governing-law" className="py-12 scroll-mt-24">
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-4">
                Governing Law
              </h2>
              <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[var(--color-ink-secondary)]">
                These Terms shall be governed by and construed in accordance with the laws of India, without regard to conflict of law principles. Any disputes arising from these Terms or your use of the App shall be subject to the exclusive jurisdiction of the courts located in India.
              </p>
            </section>

            {/* Contact & Acceptance */}
            <section id="contact" className="pt-12 space-y-8 scroll-mt-24">
              <div>
                <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-3">
                  Contact Information
                </h2>
                <p className="text-[15px] leading-[1.65] text-[var(--color-ink-secondary)] mb-5">
                  If you have questions about these Terms of Service, please contact us:
                </p>
                <a
                  href="mailto:narisnarender@gmail.com"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-medium text-white bg-[var(--color-ink)] rounded-lg hover:bg-[#23262A] transition-colors duration-150 break-all"
                >
                  <span>narisnarender@gmail.com</span>
                  <ArrowUpRight className="w-4 h-4 opacity-80 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="p-6 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
                <p className="text-[15px] font-medium leading-[1.65] text-[var(--color-ink)]">
                  By using pi-health, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
