import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-background)]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[var(--color-border)]">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-tight text-[var(--color-ink)] mb-4"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white border border-[var(--color-border)] p-0.5 shrink-0">
                <Image
                  src="/logo.png"
                  alt="Pi Health"
                  width={24}
                  height={24}
                  className="w-full h-full rounded-full object-contain"
                />
              </span>
              <span>Pi Health</span>
            </Link>
            <p className="text-[14px] leading-relaxed text-[var(--color-ink-secondary)] max-w-sm">
              Personal health tracking for vitals, medications, lab reports, and guided wellness—with clear, AI-assisted explanations. Currently in development for Android.
            </p>
          </div>

          {/* Product */}
          <div className="md:col-span-2">
            <h3 className="text-[13px] font-medium text-[var(--color-ink)] mb-4">
              Product
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              <li>
                <Link
                  href="/#features"
                  className="text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors duration-150"
                >
                  Capabilities
                </Link>
              </li>
              <li>
                <Link
                  href="/#how-it-works"
                  className="text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors duration-150"
                >
                  How it works
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors duration-150"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-2">
            <h3 className="text-[13px] font-medium text-[var(--color-ink)] mb-4">
              Legal
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              <li>
                <Link
                  href="/privacy"
                  className="text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors duration-150"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors duration-150"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/data-deletion"
                  className="text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors duration-150"
                >
                  Data Deletion
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy#data-security"
                  className="text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors duration-150"
                >
                  Data Security
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="md:col-span-3">
            <h3 className="text-[13px] font-medium text-[var(--color-ink)] mb-4">
              Support
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              <li>
                <Link
                  href="/contact"
                  className="text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors duration-150"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  href="mailto:narisnarender@gmail.com"
                  className="text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors duration-150 break-all"
                >
                  narisnarender@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Quiet Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[var(--color-ink-muted)]">
          <p>&copy; {currentYear} Pi Health. All rights reserved.</p>
          <p className="max-w-xl sm:text-right">
            Pi Health is not a medical device and does not replace professional medical advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
