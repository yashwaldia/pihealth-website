'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface NavSection {
  id: string;
  label: string;
}

export default function LegalDocNav({ sections }: { sections: NavSection[] }) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? '');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0.01 }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav aria-label="On this page" className="sticky top-24">
      <p className="text-[12px] font-medium text-[var(--color-ink-muted)] mb-4">
        Contents
      </p>
      <ul className="relative space-y-1 text-[13px] border-l border-[var(--color-border)]">
        {sections.map((section) => {
          const isActive = activeId === section.id;
          return (
            <li key={section.id} className="relative pl-4 py-1">
              {isActive && (
                <motion.span
                  layoutId="legal-toc-indicator"
                  transition={{ type: 'spring', stiffness: 360, damping: 34 }}
                  className="absolute -left-[1px] top-1 bottom-1 w-[2px] bg-[var(--color-primary-vivid)] rounded-full"
                />
              )}
              <a
                href={`#${section.id}`}
                onClick={() => setActiveId(section.id)}
                className={`block transition-colors duration-150 ${
                  isActive
                    ? 'text-[var(--color-ink)] font-medium'
                    : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                }`}
              >
                {section.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
