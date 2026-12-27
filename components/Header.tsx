'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ORGANIC_EASE, ScrollProgressBar } from '@/components/MotionPrimitives';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/what-we-measure', label: 'What We Measure' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
  { href: '/data-deletion', label: 'Data Deletion' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  return (
    <>
      <ScrollProgressBar />
      <header className="sticky top-0 z-50 bg-[var(--color-background)]/94 backdrop-blur-md border-b border-[var(--color-border)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Wordmark (seamless blended logo, no border wrapper) */}
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[16px] sm:text-[17px] font-semibold tracking-tight text-[var(--color-ink)] whitespace-nowrap shrink-0 group"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <Image
              src="/logo.png"
              alt="Pi Health"
              width={48}
              height={48}
              priority
              className="w-11 h-11 sm:w-12 sm:h-12 object-contain mix-blend-multiply shrink-0 transition-transform duration-200 group-hover:scale-105"
            />
            <span>Pi Health</span>
          </Link>

          {/* Zone 2: Primary Navigation Links with Gliding Active Indicator */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-7 text-[14px] h-16"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative h-16 inline-flex items-center whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'text-[var(--color-ink)] font-medium'
                      : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="header-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[var(--color-primary-vivid)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile/Tablet Trigger */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              href="/contact"
              className={`hidden sm:inline-flex items-center px-4 py-2 text-[13px] font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 active:scale-[0.97] ${
                isActive('/contact')
                  ? 'bg-[var(--color-primary-vivid)] text-white'
                  : 'bg-[var(--color-ink)] text-white hover:bg-[#262930]'
              }`}
            >
              Contact
            </Link>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 -mr-1.5 text-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)] rounded-lg transition-colors duration-150"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Animated Mobile & Tablet Navigation Panel */}
        <AnimatePresence initial={false}>
          {isMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.26, ease: ORGANIC_EASE }}
              className="lg:hidden overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-background)]"
            >
              <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1">
                {navLinks.map((link, idx) => {
                  const active = isActive(link.href);
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.22, delay: idx * 0.03, ease: ORGANIC_EASE }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsMenuOpen(false)}
                        className={`block py-2.5 text-[15px] transition-colors duration-150 ${
                          active
                            ? 'text-[var(--color-primary)] font-medium'
                            : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}
                <div className="pt-3 mt-2 border-t border-[var(--color-border)] sm:hidden">
                  <Link
                    href="/contact"
                    onClick={() => setIsMenuOpen(false)}
                    className="inline-flex items-center justify-center w-full px-4 py-2.5 text-[14px] font-medium text-white bg-[var(--color-ink)] rounded-lg hover:bg-[#262930] transition-colors duration-150"
                  >
                    Contact
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
