import type { ReactNode } from 'react';
import { useTilt } from '../hooks/useTilt';

interface TiltProps {
  children: ReactNode;
  className?: string;
  max?: number;
}

/**
 * Wrapper that gives any block a mouse-tracking 3D tilt + glare.
 * The actual rotation is applied via CSS using the --rx/--ry vars the hook sets.
 */
export default function Tilt({ children, className = '', max = 9 }: TiltProps) {
  const ref = useTilt<HTMLDivElement>(max);
  return (
    <div ref={ref} className={`tilt ${className}`}>
      <span className="tilt__glare" aria-hidden="true" />
      {children}
    </div>
  );
}
