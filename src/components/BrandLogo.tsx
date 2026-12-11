interface BrandLogoProps {
  size?: number;
}

export function BrandLogo({ size = 28 }: BrandLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="64" height="64" rx="14" fill="#0B3028" />
      <rect x="14" y="34" width="8" height="16" rx="2" fill="#16836C" />
      <rect x="28" y="24" width="8" height="26" rx="2" fill="#39D5A2" />
      <rect x="42" y="14" width="8" height="36" rx="2" fill="#FFFFFF" />
      <path
        d="M14 28L28 18L42 22L50 12"
        stroke="#39D5A2"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
