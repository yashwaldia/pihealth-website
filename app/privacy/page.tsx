import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const sections = [
  { id: 'introduction', label: 'Introduction' },
  { id: 'information-we-collect', label: 'Information We Collect' },
  { id: 'how-we-use', label: 'How We Use Data' },
  { id: 'third-party', label: 'Third-Party Services' },
  { id: 'data-security', label: 'Storage & Security' },
  { id: 'permissions', label: 'Android Permissions' },
  { id: 'your-rights', label: 'Your Rights & Choices' },
  { id: 'children-retention', label: 'Children & Retention' },
  { id: 'contact', label: 'Contact & Disclaimer' },
];

export default function PrivacyPage() {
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
              Privacy Policy
            </h1>
            <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[var(--color-ink-secondary)]">
              Your health data is private, secure, and belongs to you.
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
            <section id="introduction" className="pb-12 scroll-mt-24">
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-4">
                Introduction
              </h2>
              <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.7] text-[var(--color-ink-secondary)]">
                <p>
                  pi-health (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;the app&rdquo;) is committed to protecting your privacy and handling your health data with the highest level of security and transparency. This Privacy Policy explains how we collect, use, store, and protect your personal and health information when you use our mobile application.
                </p>
                <p>
                  By using pi-health, you agree to the collection and use of information in accordance with this policy.
                </p>
              </div>
            </section>

            {/* Information We Collect */}
            <section id="information-we-collect" className="py-12 scroll-mt-24">
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-8">
                Information We Collect
              </h2>

              <div className="space-y-10">
                <div>
                  <h3 className="text-[17px] font-semibold text-[var(--color-ink)] mb-4">
                    1. Personal Information
                  </h3>
                  <ul className="space-y-3 text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
                    {[
                      { label: 'Account Data', desc: 'Email address, phone number, display name, profile photo' },
                      { label: 'Profile Information', desc: 'Date of birth, age, gender, blood group, height, weight' },
                      { label: 'Device Information', desc: 'Timezone, push notification tokens, device locale' },
                    ].map((item) => (
                      <li key={item.label} className="flex gap-3">
                        <span className="text-[var(--color-primary)] select-none">&mdash;</span>
                        <span>
                          <strong className="font-medium text-[var(--color-ink)]">{item.label}:</strong> {item.desc}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-[17px] font-semibold text-[var(--color-ink)] mb-3">
                    2. Health &amp; Medical Data
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-[var(--color-ink-secondary)] mb-4">
                    We collect sensitive health information that you voluntarily provide, including:
                  </p>
                  <ul className="space-y-3 text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
                    {[
                      { label: 'Vital Signs', desc: 'Blood pressure, heart rate, blood sugar, temperature, oxygen saturation, weight' },
                      { label: 'Medication Records', desc: 'Medication names, dosages, schedules, prescription images' },
                      { label: 'Lab Reports', desc: 'Pathology reports, radiology scans, test results, medical documents' },
                      { label: 'Symptom Logs', desc: 'Health symptoms, notes, and observations' },
                      { label: "Women's Health", desc: 'Menstrual cycle data, pregnancy tracking (LMP, due date, trimester)' },
                      { label: 'Child Health', desc: "Child's name, birthdate, growth records, vaccination status" },
                      { label: 'Nutrition Data', desc: 'Food photos, meal logs, calorie intake, macronutrient tracking' },
                      { label: 'Wellness Programs', desc: 'Daily task completion, health goals, organ health tracking' },
                    ].map((item) => (
                      <li key={item.label} className="flex gap-3">
                        <span className="text-[var(--color-primary)] select-none">&mdash;</span>
                        <span>
                          <strong className="font-medium text-[var(--color-ink)]">{item.label}:</strong> {item.desc}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-[17px] font-semibold text-[var(--color-ink)] mb-4">
                    3. Images &amp; Media Files
                  </h3>
                  <ul className="space-y-2.5 text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
                    {[
                      'Prescription photos (for medication extraction)',
                      'Lab report images and PDF documents',
                      'Radiology scans and medical imaging',
                      'Food photos (for nutrition analysis)',
                      'Profile photos',
                    ].map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="text-[var(--color-primary)] select-none">&mdash;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* How We Use Data */}
            <section id="how-we-use" className="py-12 scroll-mt-24">
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-6">
                How We Use Your Information
              </h2>
              <ul className="space-y-3.5 text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
                {[
                  { label: 'Health Tracking', desc: 'Store and display your health metrics, vitals, and medical records' },
                  { label: 'AI Analysis', desc: 'Process your data using Google Gemini AI to provide health insights and analyze lab reports' },
                  { label: 'Personalized Recommendations', desc: 'Generate wellness suggestions, predict nutrient deficiencies, and provide health trends' },
                  { label: 'Reminders & Notifications', desc: 'Send medication reminders, health alerts, and wellness program updates' },
                  { label: 'Report Comparison', desc: 'Compare lab reports over time to show health progress' },
                  { label: 'Service Improvement', desc: 'Analyze usage patterns to improve app functionality' },
                ].map((item) => (
                  <li key={item.label} className="flex gap-3">
                    <span className="text-[var(--color-primary)] select-none">&mdash;</span>
                    <span>
                      <strong className="font-medium text-[var(--color-ink)]">{item.label}:</strong> {item.desc}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Third-Party Services */}
            <section id="third-party" className="py-12 scroll-mt-24">
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-6">
                Third-Party Services &amp; Data Sharing
              </h2>

              <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl divide-y divide-[var(--color-border)] mb-6">
                {[
                  {
                    title: '1. Firebase (Google Cloud)',
                    purpose: 'User authentication, database storage, file hosting',
                    shared: 'All user account data, health records, and uploaded files',
                    security: 'Enterprise-grade encryption, secure cloud storage',
                  },
                  {
                    title: '2. Google Gemini AI',
                    purpose: 'AI-powered health insights and analysis',
                    shared: 'Lab report images, prescription photos, food images, health metrics',
                    note: 'Google may process this data according to their privacy policy. We do not control how Google handles data sent to their AI services.',
                  },
                  {
                    title: '3. Expo Push Notifications',
                    purpose: 'Send medication reminders and health alerts',
                    shared: 'Device push notification tokens only (no health data)',
                  },
                ].map((service) => (
                  <div key={service.title} className="p-6">
                    <h3 className="text-[16px] font-semibold text-[var(--color-ink)] mb-3">
                      {service.title}
                    </h3>
                    <div className="space-y-1.5 text-[14px] leading-[1.6] text-[var(--color-ink-secondary)]">
                      <p>
                        <strong className="font-medium text-[var(--color-ink)]">Purpose:</strong> {service.purpose}
                      </p>
                      <p>
                        <strong className="font-medium text-[var(--color-ink)]">Data Shared:</strong> {service.shared}
                      </p>
                      {service.security && (
                        <p>
                          <strong className="font-medium text-[var(--color-ink)]">Security:</strong> {service.security}
                        </p>
                      )}
                      {service.note && (
                        <p className="pt-1 text-[var(--color-ink-muted)]">
                          <strong className="font-medium text-[var(--color-ink-secondary)]">Note:</strong> {service.note}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border)]">
                <p className="text-[14px] font-semibold text-[var(--color-status-warning)] mb-2">
                  Important Disclosure
                </p>
                <p className="text-[14px] leading-[1.65] text-[var(--color-ink-secondary)]">
                  We <strong className="font-medium text-[var(--color-ink)]">do NOT sell</strong> your health data to third parties. We <strong className="font-medium text-[var(--color-ink)]">do NOT share</strong> your data with advertisers or marketers. The only third-party sharing is with Firebase (for storage) and Google Gemini AI (for analysis) as described above.
                </p>
              </div>
            </section>

            {/* Data Storage & Security */}
            <section id="data-security" className="py-12 scroll-mt-24">
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-8">
                Data Storage &amp; Security
              </h2>

              <div className="grid sm:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-[16px] font-semibold text-[var(--color-ink)] mb-4">
                    Where Your Data is Stored
                  </h3>
                  <ul className="space-y-3 text-[14px] leading-[1.65] text-[var(--color-ink-secondary)]">
                    {[
                      { label: 'Database', value: 'Firebase Cloud Firestore (Google Cloud servers)' },
                      { label: 'Files', value: 'Firebase Cloud Storage (encrypted storage)' },
                      { label: 'Location', value: 'Multiple regions for redundancy' },
                    ].map((item) => (
                      <li key={item.label} className="flex gap-2.5">
                        <span className="text-[var(--color-primary)] select-none">&mdash;</span>
                        <span>
                          <strong className="font-medium text-[var(--color-ink)]">{item.label}:</strong> {item.value}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-[16px] font-semibold text-[var(--color-ink)] mb-4">
                    Security Measures
                  </h3>
                  <ul className="space-y-3 text-[14px] leading-[1.65] text-[var(--color-ink-secondary)]">
                    {[
                      'End-to-end encryption',
                      'Firebase Authentication',
                      'Access controls',
                      'Regular security updates',
                      'Automatic logout',
                    ].map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="text-[var(--color-primary)] select-none">&mdash;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Android Permissions */}
            <section id="permissions" className="py-12 scroll-mt-24">
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-3">
                Android Permissions
              </h2>
              <p className="text-[15px] text-[var(--color-ink-secondary)] mb-6">
                pi-health requests the following Android permissions:
              </p>

              <div className="grid sm:grid-cols-2 gap-px bg-[var(--color-border)] border border-[var(--color-border)] rounded-xl overflow-hidden">
                {[
                  { title: 'CAMERA', desc: 'Scan prescriptions, capture lab reports, take food photos' },
                  { title: 'STORAGE', desc: 'Upload medical documents and images from gallery' },
                  { title: 'NOTIFICATIONS', desc: 'Send medication reminders and health alerts' },
                  { title: 'INTERNET', desc: 'Sync data with Firebase and AI services' },
                ].map((permission) => (
                  <div key={permission.title} className="bg-[var(--color-surface)] p-5">
                    <p
                      className="text-[12px] font-medium text-[var(--color-ink)] mb-1.5"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {permission.title}
                    </p>
                    <p className="text-[14px] leading-[1.6] text-[var(--color-ink-secondary)]">
                      {permission.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Your Rights */}
            <section id="your-rights" className="py-12 scroll-mt-24">
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-6">
                Your Rights &amp; Choices
              </h2>

              <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                {[
                  { title: 'Access Your Data', desc: 'View all your health data within the app at any time' },
                  { title: 'Correct or Update Data', desc: 'Edit or update your profile and health records directly in the app' },
                  { title: 'Delete Your Data', desc: 'Delete your account and all associated data anytime', link: '/data-deletion' },
                  { title: 'Export Your Data', desc: 'Export your health reports as PDFs within the app' },
                  { title: 'Opt-Out of Notifications', desc: 'Disable push notifications in app settings or device settings' },
                ].map((right) => (
                  <div key={right.title} className="py-4 sm:py-5 grid sm:grid-cols-12 gap-2 sm:gap-6">
                    <h3 className="sm:col-span-4 text-[15px] font-medium text-[var(--color-ink)]">
                      {right.title}
                    </h3>
                    <p className="sm:col-span-8 text-[14px] leading-[1.65] text-[var(--color-ink-secondary)]">
                      {right.desc}
                      {right.link && (
                        <>
                          {'. '}
                          <Link
                            href={right.link}
                            className="text-[var(--color-ink)] underline underline-offset-4 decoration-[var(--color-border-strong)] hover:decoration-[var(--color-ink)] font-medium transition-colors"
                          >
                            Learn more &rarr;
                          </Link>
                        </>
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Children's Privacy & Data Retention */}
            <section id="children-retention" className="py-12 scroll-mt-24">
              <div className="grid sm:grid-cols-2 gap-10">
                <div>
                  <h2 className="text-[19px] font-semibold text-[var(--color-ink)] mb-3">
                    Children&apos;s Privacy
                  </h2>
                  <p className="text-[14px] leading-[1.7] text-[var(--color-ink-secondary)]">
                    Our Child Care module allows parents to track their children&apos;s health. If you create a child profile, you must be the parent or legal guardian. This data is stored securely and is only accessible by the parent account holder.
                  </p>
                </div>

                <div>
                  <h2 className="text-[19px] font-semibold text-[var(--color-ink)] mb-3">
                    Data Retention
                  </h2>
                  <p className="text-[14px] leading-[1.7] text-[var(--color-ink-secondary)]">
                    We retain your data for as long as your account is active. When you delete your account, all data is permanently removed within 30 days.
                  </p>
                </div>
              </div>
            </section>

            {/* Contact & Medical Disclaimer */}
            <section id="contact" className="pt-12 space-y-8 scroll-mt-24">
              <div>
                <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] mb-3">
                  Contact Us
                </h2>
                <p className="text-[15px] leading-[1.65] text-[var(--color-ink-secondary)] mb-5">
                  If you have any questions about this Privacy Policy or how we handle your data, please contact us:
                </p>
                <a
                  href="mailto:narisnarender@gmail.com"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-medium text-white bg-[var(--color-ink)] rounded-lg hover:bg-[#23262A] transition-colors duration-150 break-all"
                >
                  <span>narisnarender@gmail.com</span>
                  <ArrowUpRight className="w-4 h-4 opacity-80 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="p-6 rounded-xl bg-[#FDF4F3] border border-[#F3D1CE]">
                <h3 className="text-[15px] font-semibold text-[var(--color-status-error)] mb-2">
                  Important Medical Disclaimer
                </h3>
                <p className="text-[14px] leading-[1.7] text-[var(--color-ink-secondary)]">
                  pi-health is <strong className="font-medium text-[var(--color-ink)]">NOT a medical device</strong> and should not be used for medical diagnosis or treatment. All AI-generated insights are for informational purposes only. Always consult a qualified healthcare professional for medical advice. This app is not HIPAA-compliant and should not be used to store Protected Health Information (PHI) in regulated healthcare settings.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
