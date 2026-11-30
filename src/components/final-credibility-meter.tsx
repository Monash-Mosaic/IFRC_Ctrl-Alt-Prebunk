'use client';

import { useCredibilityStore } from '@/lib/use-credibility-store';
import { useSavedFinalCredibility } from '@/lib/use-game-store';
import { cn } from '@/lib/utils';

export default function FinalCredibilityMeter({ className }: { className?: string }) {
  const credibility = useCredibilityStore((state) => state.credibility);
  const initialCredibility = useCredibilityStore((state) => state.initialCredibility);
  const saved = useSavedFinalCredibility();
  const maximum = Math.max(saved.maximum ?? initialCredibility, 1);
  const value = Math.min(Math.max(saved.value ?? credibility, 0), maximum);

  return (
    <div className={cn('mx-auto w-full max-w-xs text-sm font-semibold text-[#011E41]', className)}>
      <p className="text-start">Final credibility</p>
      {/* biome-ignore lint/a11y/useSemanticElements: image export needs a rendered fill instead of a native meter pseudo-element. */}
      <div
        role="meter"
        aria-label="Final credibility"
        aria-valuemin={0}
        aria-valuemax={maximum}
        aria-valuenow={value}
        className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white"
      >
        <div
          className="h-full rounded-full bg-[#23D99A]"
          style={{ width: `${(value / maximum) * 100}%` }}
        />
      </div>
    </div>
  );
}
