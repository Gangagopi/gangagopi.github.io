import type { CSSProperties, ReactNode } from 'react';
import { useReveal } from '../../hooks/useReveal';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function Reveal({ children, className, delayMs = 0 }: RevealProps) {
  const { ref, revealState } = useReveal<HTMLDivElement>();

  const style: CSSProperties | undefined =
    delayMs > 0 ? { transitionDelay: `${String(delayMs)}ms` } : undefined;

  return (
    <div ref={ref} data-reveal={revealState} className={className} style={style}>
      {children}
    </div>
  );
}
