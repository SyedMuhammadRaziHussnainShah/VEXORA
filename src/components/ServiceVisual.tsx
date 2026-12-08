import React from 'react';
import {
  Globe,
  Palette,
  TrendingUp,
  Server,
  ShoppingCart,
  Cpu,
} from 'lucide-react';
import type { ServiceItem } from '../config/agencyConfig';

export function ServiceIcon({
  variant,
  className = 'h-5 w-5',
}: {
  variant: ServiceItem['visualVariant'];
  className?: string;
}) {
  switch (variant) {
    case 'web':
      return <Globe className={className} aria-hidden="true" />;
    case 'branding':
      return <Palette className={className} aria-hidden="true" />;
    case 'marketing':
      return <TrendingUp className={className} aria-hidden="true" />;
    case 'hosting':
      return <Server className={className} aria-hidden="true" />;
    case 'ecommerce':
      return <ShoppingCart className={className} aria-hidden="true" />;
    case 'custom':
      return <Cpu className={className} aria-hidden="true" />;
  }
}

/**
 * Architectural dark-luxury visual composition for Service & Concept Portfolio cards.
 * Uses pure crisp UI wireframes & vector geometry so there are zero broken external images.
 */
export function ArchitecturalPreview({
  variant,
  label,
}: {
  variant: 'web' | 'branding' | 'marketing' | 'hosting' | 'ecommerce' | 'custom' | 'graphic';
  label: string;
}) {
  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#071426] via-[#05070D] to-[#071426] p-5"
      aria-label={label}
    >
      {/* Subtle radial accent light */}
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#087BFF]/20 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-[#00C8FF]/10 blur-2xl"
        aria-hidden="true"
      />

      {variant === 'web' && (
        <div className="relative flex h-full flex-col justify-between rounded-lg border border-white/10 bg-[#05070D]/90 p-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/25" />
            </div>
            <div className="h-2 w-24 rounded-full bg-white/10" />
          </div>
          <div className="grid grid-cols-12 gap-3 pt-3">
            <div className="col-span-7 space-y-2">
              <div className="h-3 w-3/4 rounded bg-[#087BFF]/70" />
              <div className="h-2 w-full rounded bg-white/15" />
              <div className="h-2 w-5/6 rounded bg-white/10" />
              <div className="mt-3 h-6 w-20 rounded bg-[#00C8FF]/80" />
            </div>
            <div className="col-span-5 rounded-md border border-white/10 bg-[#071426] p-2.5">
              <div className="h-full w-full rounded bg-gradient-to-tr from-[#087BFF]/30 to-[#00C8FF]/20" />
            </div>
          </div>
        </div>
      )}

      {(variant === 'branding' || variant === 'graphic') && (
        <div className="relative grid h-full grid-cols-12 gap-3">
          <div className="col-span-7 flex flex-col justify-between rounded-lg border border-white/10 bg-[#05070D]/90 p-4">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#087BFF] to-[#00C8FF]" />
            <div className="space-y-2">
              <div className="h-2.5 w-2/3 rounded bg-white/80" />
              <div className="h-2 w-full rounded bg-white/15" />
              <div className="h-2 w-1/2 rounded bg-white/10" />
            </div>
          </div>
          <div className="col-span-5 flex flex-col gap-2.5">
            <div className="flex-1 rounded-lg border border-white/10 bg-[#087BFF]/20 p-2.5 flex items-end">
              <span className="font-mono text-[10px] text-[#00C8FF]">#087BFF</span>
            </div>
            <div className="flex-1 rounded-lg border border-white/10 bg-[#071426] p-2.5 flex items-end">
              <span className="font-mono text-[10px] text-[#C8CED8]">#C8CED8</span>
            </div>
          </div>
        </div>
      )}

      {variant === 'marketing' && (
        <div className="relative flex h-full flex-col justify-between rounded-lg border border-white/10 bg-[#05070D]/90 p-4">
          <div className="flex items-center justify-between">
            <div className="h-2.5 w-28 rounded bg-white/25" />
            <div className="h-2.5 w-12 rounded bg-[#00C8FF]/60" />
          </div>
          <div className="flex items-end gap-2.5 pt-4 h-28">
            <div className="flex-1 rounded-t bg-white/10 h-[35%]" />
            <div className="flex-1 rounded-t bg-white/15 h-[52%]" />
            <div className="flex-1 rounded-t bg-[#087BFF]/55 h-[68%]" />
            <div className="flex-1 rounded-t bg-[#087BFF]/80 h-[82%]" />
            <div className="flex-1 rounded-t bg-gradient-to-t from-[#087BFF] to-[#00C8FF] h-full" />
          </div>
        </div>
      )}

      {variant === 'hosting' && (
        <div className="relative flex h-full flex-col justify-center gap-2.5 rounded-lg border border-white/10 bg-[#05070D]/90 p-4">
          {['DNS Routing', 'SSL / HTTPS', 'Edge Deploy'].map((row, idx) => (
            <div
              key={row}
              className="flex items-center justify-between rounded-md border border-white/10 bg-[#071426]/80 px-3 py-2"
            >
              <span className="font-mono text-xs text-[#C8CED8]">{row}</span>
              <span
                className={`font-mono text-[11px] ${
                  idx === 2 ? 'text-[#00C8FF]' : 'text-[#087BFF]'
                }`}
              >
                HTTPS
              </span>
            </div>
          ))}
        </div>
      )}

      {variant === 'ecommerce' && (
        <div className="relative grid h-full grid-cols-3 gap-2.5 rounded-lg border border-white/10 bg-[#05070D]/90 p-3.5">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="flex flex-col justify-between rounded-md border border-white/10 bg-[#071426]/70 p-2.5"
            >
              <div className="h-14 rounded bg-gradient-to-br from-white/10 to-[#087BFF]/20" />
              <div className="space-y-1.5 pt-2">
                <div className="h-2 w-4/5 rounded bg-white/60" />
                <div className="h-2 w-1/2 rounded bg-[#00C8FF]/70" />
              </div>
            </div>
          ))}
        </div>
      )}

      {variant === 'custom' && (
        <div className="relative flex h-full items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#05070D]/90 p-4">
          <div className="space-y-2.5 w-1/2">
            <div className="h-2.5 w-3/4 rounded bg-[#00C8FF]/75" />
            <div className="h-2 w-full rounded bg-white/15" />
            <div className="h-2 w-5/6 rounded bg-white/15" />
            <div className="h-6 w-24 rounded border border-[#087BFF]/50 bg-[#087BFF]/20" />
          </div>
          <div className="grid grid-cols-2 gap-2 w-1/2 h-full">
            <div className="rounded border border-white/10 bg-[#071426]" />
            <div className="rounded border border-[#087BFF]/40 bg-[#087BFF]/15" />
            <div className="rounded border border-[#00C8FF]/30 bg-[#00C8FF]/10" />
            <div className="rounded border border-white/10 bg-[#071426]" />
          </div>
        </div>
      )}
    </div>
  );
}
