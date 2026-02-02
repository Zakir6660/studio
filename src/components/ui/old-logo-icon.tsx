import { cn } from '@/lib/utils';

export function LogoIcon({ className, ...props }: React.HTMLAttributes<SVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      className={cn('h-8 w-8', className)}
      {...props}
    >
      <defs>
        <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))' }} />
          <stop offset="80%" style={{ stopColor: 'hsl(var(--accent))' }} />
        </linearGradient>
      </defs>
      {/* Outer ring */}
      <path
        fill="none"
        stroke="url(#logo-grad)"
        strokeWidth="8"
        strokeLinecap="round"
        d="M 85 25 A 42 42 0 1 1 25 85"
      />
      <path
        fill="none"
        stroke="url(#logo-grad)"
        strokeWidth="8"
        strokeLinecap="round"
        d="M 75 15 A 42 42 0 0 0 15 75"
      />

      {/* Person Icon */}
      <circle cx="50" cy="45" r="14" fill="hsl(var(--primary))" />
      <path
        d="M 30 90 C 30 70, 70 70, 70 90 Z"
        fill="hsl(var(--primary))"
      />

      {/* Pixels */}
      <g fill="hsl(var(--primary))">
        <rect x="76" y="20" width="7" height="7" rx="1" />
        <rect x="85" y="28" width="7" height="7" rx="1" />
        <rect x="85" y="12" width="7" height="7" rx="1" />
        <rect x="94" y="20" width="7" height="7" rx="1" />
      </g>
    </svg>
  );
}
