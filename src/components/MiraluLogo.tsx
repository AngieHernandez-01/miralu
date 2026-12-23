/**
 * Official Miralú brand mark: a warm rising sun nestled behind two gentle botanical leaves,
 * evoking "mirar con luz" (calm, guided discovery for children under age 6).
 */
export function MiraluLogo({ size = 40 }: { size?: number }) {
  return (
    <span
      className="miralu-logo"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="miralu-bg" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#244F44" />
            <stop offset="100%" stopColor="#3B7261" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="14" fill="url(#miralu-bg)" />
        {/* Warm sun */}
        <circle cx="24" cy="20" r="8.5" fill="#F4CC72" />
        <circle cx="24" cy="20" r="12" fill="#F4CC72" opacity="0.22" />
        {/* Gentle left and right botanical leaves cradling the sun */}
        <path
          d="M9 31C10 22.5 17 19.5 24 25.5C20.5 31 15 33.5 9 31Z"
          fill="#9BC4AE"
        />
        <path
          d="M39 31C38 22.5 31 19.5 24 25.5C27.5 31 33 33.5 39 31Z"
          fill="#E59877"
        />
        {/* Calm horizon arc */}
        <path
          d="M11 36C15.5 33 20 32 24 32C28 32 32.5 33 37 36"
          stroke="#FFFDF9"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.9"
        />
      </svg>
    </span>
  );
}
