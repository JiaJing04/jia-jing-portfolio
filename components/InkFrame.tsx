/**
 * A bold hand-inked rectangle that stretches to fill its box. The line stays the same
 * weight at any size (non-scaling stroke); only the wobble stretches.
 */
export default function InkFrame({ className = "" }: { className?: string }) {
  return (
    <svg className={`ink-frame ${className}`} viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M6 9 C200 4 420 10 640 6 S900 4 994 8 C998 200 992 420 995 640 S997 880 993 993 C800 997 560 991 340 995 S120 997 8 992 C3 800 10 560 6 340 S4 120 6 9 Z"
        fill="none"
        stroke="#1d1514"
        strokeWidth="7"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
