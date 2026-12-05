import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  index?: string;
  title: string;
  description: string;
}

export default function FeatureCard({ icon: Icon, index, title, description }: FeatureCardProps) {
  return (
    <div className="group bg-[var(--color-surface)] p-6 sm:p-8 flex flex-col justify-between transition-colors duration-150 hover:bg-[var(--color-app-canvas)]/45 h-full">
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="w-9 h-9 rounded-full bg-[var(--color-primary-light)] flex items-center justify-center transition-colors duration-150 group-hover:bg-[#FCE6D8]">
            <Icon
              className="w-[17px] h-[17px] text-[var(--color-primary-vivid)]"
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </div>
          {index && (
            <span
              className="text-[12px] text-[var(--color-ink-muted)] tabular-nums"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {index}
            </span>
          )}
        </div>
        <h3 className="text-[17px] font-semibold text-[var(--color-ink)] mb-2.5 tracking-[-0.015em]">
          {title}
        </h3>
        <p className="text-[14px] text-[var(--color-ink-secondary)] leading-[1.65]">
          {description}
        </p>
      </div>
    </div>
  );
}
