export function UnicornLogo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Unicorn Garden Logo"
    >
      <path
        d="M12.92,2.62a1,1,0,0,0-.84.2,1,1,0,0,0-.38.82v2.46a1,1,0,0,1-1.83.51,7.2,7.2,0,0,0-5.4-3.23,1,1,0,0,0-1,.75,12.18,12.18,0,0,0,2.1,8.3A9.23,9.23,0,0,1,7.39,18,1,1,0,0,0,7.2,19.85a10,10,0,0,0,6-3.71,1,1,0,0,1,1.48-.1,11.23,11.23,0,0,0,5,3.19,1,1,0,0,0,1.15-1.3,7.66,7.66,0,0,1-1.38-4.22,1,1,0,0,1,.73-1,8.45,8.45,0,0,0,3.3-3.6,1,1,0,0,0-.46-1.34,10.68,10.68,0,0,0-6.1-2.2A1,1,0,0,1,15.2,5.1V3.64A1,1,0,0,0,14.34,2.5,1,1,0,0,0,12.92,2.62Z"
        fill="currentColor"
      />
      <path
        d="M11.66 2.37L10.2 4.63"
        stroke="hsl(var(--background))"
        strokeWidth="0.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
