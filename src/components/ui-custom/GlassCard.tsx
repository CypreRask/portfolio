import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  id?: string;
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: 'none' | 'chlorophyll' | 'amber';
}

export function GlassCard({ id, children, className = '', hover = true }: GlassCardProps) {
  return (
    <div
      id={id}
      className={cn(
        'relative rounded-[3px] overflow-hidden bg-card border-2 border-border',
        hover && 'transition-colors duration-200 hover:border-primary/70',
        className,
      )}
    >
      {children}
    </div>
  );
}
