export function LogoMark({ size = 38 }: { size?: number }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true">
      <defs>
        <linearGradient id="roomlynk-logo-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#16A870" />
          <stop offset="1" stopColor="#0F6445" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#roomlynk-logo-gradient)" />
      <path d="M9 20.5 20 11l11 9.5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12.5 19v10.5h15V19" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="17.5" y="23" width="5" height="6.5" rx="1.2" fill="#fff" />
    </svg>
  );
}