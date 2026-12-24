import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

interface HoverButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  showArrow?: boolean;
  type?: 'button' | 'submit';
}

export function HoverButton({
  children,
  to,
  href,
  external,
  onClick,
  variant = 'primary',
  className = '',
  showArrow = true,
  type = 'button',
}: HoverButtonProps) {
  const base =
    'group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-tight transition-transform duration-200 active:scale-[0.98] cursor-pointer whitespace-nowrap';

  const variants = {
    primary:
      'bg-[var(--cf-lime)] text-[#070b0d] hover:-translate-y-0.5 hover:bg-[var(--cf-lime-soft)]',
    secondary:
      'border border-[var(--cf-border-strong)] bg-[var(--cf-surface)] text-[var(--cf-ink)] hover:-translate-y-0.5 hover:border-[var(--cf-lime)]',
    ghost:
      'border border-transparent text-[var(--cf-ink-soft)] hover:text-[var(--cf-lime)] px-3',
  };

  const inner = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight
          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </>
  );

  const classes = `${base} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes}>
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={classes}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}
