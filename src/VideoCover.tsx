import type { CoverTheme } from "./catalog-repository";
import {
  PROFILE_COLOR_OPTIONS,
  type ProfileColor,
} from "./profile-repository";

/**
 * Handcrafted editorial Montessori & storybook covers for catalog and child cards.
 * Warm, calm, neutral, pre-reader friendly art with subtle depth and zero looping motion.
 */
export function VideoCover({
  itemId,
  theme,
  coverImageUrl,
}: {
  itemId: string;
  theme?: CoverTheme;
  coverImageUrl?: string;
}) {
  if (coverImageUrl) {
    return (
      <div className="video-cover" data-cover={itemId} aria-hidden="true">
        <img src={coverImageUrl} alt="" loading="lazy" />
      </div>
    );
  }
  const resolvedTheme: CoverTheme =
    theme ??
    (itemId === "sample-item-1"
      ? "nature"
      : itemId === "sample-item-2"
        ? "shapes"
        : "linen");

  if (resolvedTheme === "linen") {
    return (
      <div className="video-cover" data-cover={itemId} aria-hidden="true">
        <svg viewBox="0 0 360 225" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id={`linen-${itemId}`} x1="0" y1="0" x2="360" y2="225" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FAF6EE" />
              <stop offset="100%" stopColor="#EFE6D6" />
            </linearGradient>
          </defs>
          <rect width="360" height="225" fill={`url(#linen-${itemId})`} />
          <circle cx="180" cy="112" r="76" fill="#FFFDF9" opacity="0.72" />
          <path d="M92 162C92 114 132 74 180 74C228 74 268 114 268 162" stroke="#C9B79C" strokeWidth="10" strokeLinecap="round" />
          <path d="M122 162C122 130 148 104 180 104C212 104 238 130 238 162" stroke="#D9C8AE" strokeWidth="10" strokeLinecap="round" />
          <circle cx="180" cy="144" r="18" fill="#B79E7B" />
          <rect x="68" y="176" width="224" height="6" rx="3" fill="#DDD0BC" />
        </svg>
      </div>
    );
  }

  if (resolvedTheme === "clay") {
    return (
      <div className="video-cover" data-cover={itemId} aria-hidden="true">
        <svg viewBox="0 0 360 225" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id={`clay-${itemId}`} x1="0" y1="0" x2="360" y2="225" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F8EFE7" />
              <stop offset="100%" stopColor="#EEDDD0" />
            </linearGradient>
          </defs>
          <rect width="360" height="225" fill={`url(#clay-${itemId})`} />
          <circle cx="132" cy="118" r="56" fill="#D89A7E" opacity="0.88" />
          <circle cx="222" cy="108" r="46" fill="#E5C0A7" opacity="0.92" />
          <path d="M104 176C148 148 212 148 256 176H104Z" fill="#B97A5F" opacity="0.82" />
          <circle cx="256" cy="64" r="14" fill="#F2D7B6" />
        </svg>
      </div>
    );
  }

  if (resolvedTheme === "wood") {
    return (
      <div className="video-cover" data-cover={itemId} aria-hidden="true">
        <svg viewBox="0 0 360 225" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id={`wood-${itemId}`} x1="0" y1="0" x2="0" y2="225" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F7F1E5" />
              <stop offset="100%" stopColor="#EAE0CC" />
            </linearGradient>
          </defs>
          <rect width="360" height="225" fill={`url(#wood-${itemId})`} />
          <rect x="0" y="172" width="360" height="53" fill="#DECDB3" />
          {/* Montessori wooden rainbow arches in natural oak tones */}
          <path d="M88 172C88 121 129 80 180 80C231 80 272 121 272 172H248C248 134 218 104 180 104C142 104 112 134 112 172H88Z" fill="#B5916B" />
          <path d="M116 172C116 137 145 108 180 108C215 108 244 137 244 172H222C222 149 203 130 180 130C157 130 138 149 138 172H116Z" fill="#CCA983" />
          <path d="M144 172C144 152 160 136 180 136C200 136 216 152 216 172H144Z" fill="#DFC39F" />
        </svg>
      </div>
    );
  }

  if (resolvedTheme === "sage") {
    return (
      <div className="video-cover" data-cover={itemId} aria-hidden="true">
        <svg viewBox="0 0 360 225" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id={`sage-${itemId}`} x1="0" y1="0" x2="360" y2="225" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F4F7F2" />
              <stop offset="100%" stopColor="#E4ECE2" />
            </linearGradient>
          </defs>
          <rect width="360" height="225" fill={`url(#sage-${itemId})`} />
          <circle cx="180" cy="112" r="74" fill="#FFFDF9" opacity="0.68" />
          <path d="M180 184C180 140 180 96 180 56" stroke="#5E7C68" strokeWidth="5" strokeLinecap="round" />
          <path d="M180 144C142 140 124 120 128 98C154 100 174 118 180 144Z" fill="#89A993" />
          <path d="M180 124C218 120 236 100 232 78C206 80 186 98 180 124Z" fill="#A2BEA9" />
          <path d="M180 92C154 88 142 74 146 58C164 60 176 74 180 92Z" fill="#73957E" />
        </svg>
      </div>
    );
  }

  if (resolvedTheme === "pebbles") {
    return (
      <div className="video-cover" data-cover={itemId} aria-hidden="true">
        <svg viewBox="0 0 360 225" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id={`pebbles-${itemId}`} x1="0" y1="0" x2="0" y2="225" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5F3EE" />
              <stop offset="100%" stopColor="#E7E2D8" />
            </linearGradient>
          </defs>
          <rect width="360" height="225" fill={`url(#pebbles-${itemId})`} />
          <ellipse cx="180" cy="186" rx="112" ry="12" fill="#D5CEC2" opacity="0.65" />
          {/* Balanced Zen / Montessori river cairn */}
          <ellipse cx="180" cy="160" rx="74" ry="26" fill="#9E978B" />
          <ellipse cx="182" cy="122" rx="54" ry="21" fill="#BCB4A5" />
          <ellipse cx="177" cy="90" rx="36" ry="16" fill="#D6C8B4" />
          <ellipse cx="181" cy="64" rx="20" ry="12" fill="#C98F72" />
        </svg>
      </div>
    );
  }

  if (resolvedTheme === "numbers") {
    return (
      <div className="video-cover" data-cover={itemId} aria-hidden="true">
        <svg viewBox="0 0 360 225" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id={`numbers-${itemId}`} x1="0" y1="0" x2="360" y2="225" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F9F4EB" />
              <stop offset="100%" stopColor="#EEE5D6" />
            </linearGradient>
          </defs>
          <rect width="360" height="225" fill={`url(#numbers-${itemId})`} />
          {/* Montessori wooden abacus frame */}
          <rect x="76" y="48" width="208" height="132" rx="18" stroke="#B59673" strokeWidth="10" fill="#FFFDF8" opacity="0.7" />
          <line x1="82" y1="84" x2="278" y2="84" stroke="#CBB69A" strokeWidth="4" />
          <line x1="82" y1="116" x2="278" y2="116" stroke="#CBB69A" strokeWidth="4" />
          <line x1="82" y1="148" x2="278" y2="148" stroke="#CBB69A" strokeWidth="4" />
          {/* Counting beads row 1 (1 bead) */}
          <circle cx="122" cy="84" r="12" fill="#D47E5E" />
          {/* Counting beads row 2 (2 beads) */}
          <circle cx="122" cy="116" r="12" fill="#6D9580" />
          <circle cx="152" cy="116" r="12" fill="#6D9580" />
          {/* Counting beads row 3 (3 beads) */}
          <circle cx="122" cy="148" r="12" fill="#DFB45F" />
          <circle cx="152" cy="148" r="12" fill="#DFB45F" />
          <circle cx="182" cy="148" r="12" fill="#DFB45F" />
          <circle cx="238" cy="84" r="12" fill="#D8C8B0" />
          <circle cx="238" cy="116" r="12" fill="#D8C8B0" />
          <circle cx="238" cy="148" r="12" fill="#D8C8B0" />
        </svg>
      </div>
    );
  }

  if (resolvedTheme === "letters") {
    return (
      <div className="video-cover" data-cover={itemId} aria-hidden="true">
        <svg viewBox="0 0 360 225" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id={`letters-${itemId}`} x1="0" y1="0" x2="360" y2="225" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F6F3EC" />
              <stop offset="100%" stopColor="#E9E3D7" />
            </linearGradient>
          </defs>
          <rect width="360" height="225" fill={`url(#letters-${itemId})`} />
          <rect x="0" y="172" width="360" height="53" fill="#E0D6C4" />
          {/* Three calm Montessori sandpaper-letter wooden tiles */}
          <rect x="74" y="88" width="64" height="84" rx="12" fill="#D98A6C" />
          <text x="106" y="144" textAnchor="middle" fill="#FFFDF8" fontSize="36" fontWeight="700" fontFamily="Nunito, sans-serif">A</text>
          <rect x="148" y="68" width="64" height="104" rx="12" fill="#688E79" />
          <text x="180" y="134" textAnchor="middle" fill="#FFFDF8" fontSize="36" fontWeight="700" fontFamily="Nunito, sans-serif">B</text>
          <rect x="222" y="94" width="64" height="78" rx="12" fill="#7D9BB0" />
          <text x="254" y="146" textAnchor="middle" fill="#FFFDF8" fontSize="36" fontWeight="700" fontFamily="Nunito, sans-serif">C</text>
        </svg>
      </div>
    );
  }

  if (resolvedTheme === "music") {
    return (
      <div className="video-cover" data-cover={itemId} aria-hidden="true">
        <svg viewBox="0 0 360 225" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id={`music-${itemId}`} x1="0" y1="0" x2="360" y2="225" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FBF6EC" />
              <stop offset="100%" stopColor="#EFE6D4" />
            </linearGradient>
          </defs>
          <rect width="360" height="225" fill={`url(#music-${itemId})`} />
          {/* Soft sound wave arcs */}
          <path d="M108 72C146 52 214 52 252 72" stroke="#D5C4A9" strokeWidth="4" strokeLinecap="round" />
          <path d="M132 90C158 76 202 76 228 90" stroke="#DFD1BA" strokeWidth="4" strokeLinecap="round" />
          {/* Wooden Montessori xylophone bars */}
          <rect x="88" y="106" width="28" height="82" rx="10" fill="#D47E5E" />
          <rect x="128" y="114" width="28" height="74" rx="10" fill="#DFB25C" />
          <rect x="168" y="122" width="28" height="66" rx="10" fill="#7CA18A" />
          <rect x="208" y="130" width="28" height="58" rx="10" fill="#7C9FB2" />
          <rect x="248" y="138" width="28" height="50" rx="10" fill="#A996B2" />
          <circle cx="102" cy="120" r="3.5" fill="#FFFDF8" />
          <circle cx="142" cy="128" r="3.5" fill="#FFFDF8" />
          <circle cx="182" cy="136" r="3.5" fill="#FFFDF8" />
          <circle cx="222" cy="144" r="3.5" fill="#FFFDF8" />
          <circle cx="262" cy="152" r="3.5" fill="#FFFDF8" />
        </svg>
      </div>
    );
  }

  if (resolvedTheme === "nature") {
    return (
      <div className="video-cover" data-cover={itemId} aria-hidden="true">
        <svg viewBox="0 0 360 225" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id={`sky-${itemId}`} x1="0" y1="0" x2="0" y2="225" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDF6E7" />
              <stop offset="100%" stopColor="#F5E8CC" />
            </linearGradient>
          </defs>
          <rect width="360" height="225" fill={`url(#sky-${itemId})`} />
          <circle cx="288" cy="54" r="38" fill="#F8DF9E" opacity="0.55" />
          <circle cx="288" cy="54" r="24" fill="#F0C76E" />
          <path d="M44 58C44 51 50 46 57 46C60 40 67 36 74 37C82 38 88 43 90 50C96 51 100 56 100 62H44V58Z" fill="#FFFDF8" opacity="0.88" />
          <path d="M0 156C66 124 148 122 224 146C276 162 320 158 360 142V225H0V156Z" fill="#CFE1D4" />
          <path d="M0 178C86 152 174 156 258 176C300 186 334 184 360 172V225H0V178Z" fill="#A6C7B3" />
          <path d="M0 202C110 186 230 190 360 202V225H0V202Z" fill="#82AE96" />
          <path d="M138 206C138 158 146 122 162 88" stroke="#244F44" strokeWidth="6" strokeLinecap="round" />
          <path d="M142 162C102 156 82 132 88 106C116 108 138 130 142 162Z" fill="#4E826D" />
          <path d="M148 138C186 128 208 108 204 82C176 84 154 106 148 138Z" fill="#6B9E88" />
          <circle cx="162" cy="72" r="16" fill="#DE7E5D" />
          <circle cx="144" cy="84" r="15" fill="#E89A7D" />
          <circle cx="180" cy="84" r="15" fill="#E89A7D" />
          <circle cx="151" cy="101" r="15" fill="#DE7E5D" />
          <circle cx="173" cy="101" r="15" fill="#DE7E5D" />
          <circle cx="162" cy="86" r="12" fill="#F4CC72" />
          <circle cx="162" cy="86" r="5" fill="#DF9E46" />
          <ellipse cx="238" cy="90" rx="13" ry="9" transform="rotate(-24 238 90)" fill="#E39A5C" />
          <ellipse cx="255" cy="94" rx="11" ry="8" transform="rotate(24 255 94)" fill="#E9B06F" />
          <circle cx="246" cy="95" r="3" fill="#244F44" />
        </svg>
      </div>
    );
  }

  if (resolvedTheme === "shapes") {
    return (
      <div className="video-cover" data-cover={itemId} aria-hidden="true">
        <svg viewBox="0 0 360 225" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id={`room-${itemId}`} x1="0" y1="0" x2="360" y2="225" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F8F3E9" />
              <stop offset="100%" stopColor="#EFE7D8" />
            </linearGradient>
          </defs>
          <rect width="360" height="225" fill={`url(#room-${itemId})`} />
          <circle cx="96" cy="64" r="54" fill="#FFFDF8" opacity="0.65" />
          <rect x="0" y="170" width="360" height="55" fill="#E3D6C1" />
          <rect x="0" y="170" width="360" height="4" fill="#D4C3A8" />
          <ellipse cx="98" cy="176" rx="40" ry="6" fill="#C9B79A" opacity="0.55" />
          <ellipse cx="182" cy="176" rx="48" ry="6" fill="#C9B79A" opacity="0.55" />
          <ellipse cx="268" cy="176" rx="46" ry="6" fill="#C9B79A" opacity="0.55" />
          <circle cx="98" cy="126" r="42" fill="#DE7E5D" />
          <circle cx="98" cy="126" r="19" fill="#F8E2D8" />
          <path d="M182 58L232 170H132L182 58Z" fill="#4E826D" />
          <circle cx="182" cy="40" r="12" fill="#EBBF66" />
          <rect x="234" y="96" width="68" height="74" rx="18" fill="#6F9AB2" />
          <path d="M222 170C222 142 244 120 272 120C300 120 322 142 322 170H222Z" fill="#EBBF66" />
          <path d="M244 170C244 155 256 142 272 142C288 142 300 155 300 170H244Z" fill="#F8EFE0" />
        </svg>
      </div>
    );
  }

  if (resolvedTheme === "sky") {
    return (
      <div className="video-cover" data-cover={itemId} aria-hidden="true">
        <svg viewBox="0 0 360 225" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id={`calm-sky-${itemId}`} x1="0" y1="0" x2="0" y2="225" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#DCEAF2" />
              <stop offset="100%" stopColor="#F6EFE1" />
            </linearGradient>
          </defs>
          <rect width="360" height="225" fill={`url(#calm-sky-${itemId})`} />
          <circle cx="180" cy="96" r="44" fill="#F7D98E" opacity="0.65" />
          <circle cx="180" cy="96" r="28" fill="#F1C568" />
          <path d="M46 116C46 104 56 95 68 95C73 83 85 75 99 77C112 78 122 87 125 99C135 100 142 108 142 118H46V116Z" fill="#FFFDF9" />
          <path d="M214 132C214 122 223 114 233 114C238 104 248 98 260 100C271 101 280 109 282 119C290 120 296 126 296 134H214V132Z" fill="#FFFDF9" opacity="0.92" />
          <path d="M0 176C90 154 180 158 270 174C308 180 336 178 360 170V225H0V176Z" fill="#BFD5C9" />
          <path d="M0 198C120 184 240 188 360 198V225H0V198Z" fill="#95B8A6" />
        </svg>
      </div>
    );
  }

  return (
    <div className="video-cover" data-cover={itemId} aria-hidden="true">
      <svg viewBox="0 0 360 225" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={`story-${itemId}`} x1="0" y1="0" x2="360" y2="225" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FBF3E4" />
            <stop offset="100%" stopColor="#F1E2CC" />
          </linearGradient>
        </defs>
        <rect width="360" height="225" fill={`url(#story-${itemId})`} />
        <circle cx="180" cy="108" r="66" fill="#FFFDF9" opacity="0.7" />
        <path d="M84 152C84 134 114 126 180 134V186C118 178 84 184 84 184V152Z" fill="#FFFDF9" stroke="#D9C7AE" strokeWidth="3" />
        <path d="M276 152C276 134 246 126 180 134V186C242 178 276 184 276 184V152Z" fill="#FAF5EA" stroke="#D9C7AE" strokeWidth="3" />
        <path d="M180 134V186" stroke="#C8B192" strokeWidth="3" />
        <circle cx="132" cy="84" r="10" fill="#EBBF66" />
        <circle cx="232" cy="76" r="14" fill="#DE7E5D" opacity="0.85" />
        <circle cx="184" cy="58" r="7" fill="#4E826D" />
        <path d="M168 104L198 118L168 132V104Z" fill="#244F44" />
      </svg>
    </div>
  );
}

export function ProfileAvatar({
  label,
  index,
  color,
  size = "md",
}: {
  label: string;
  index: number;
  color?: ProfileColor;
  size?: "sm" | "md" | "lg";
}) {
  const palette =
    (color && PROFILE_COLOR_OPTIONS.find((option) => option.id === color)) ??
    PROFILE_COLOR_OPTIONS[Math.abs(index) % PROFILE_COLOR_OPTIONS.length];
  const initial = label.trim().charAt(0).toUpperCase() || "M";
  return (
    <span
      className={`profile-avatar-badge profile-avatar-badge--${size}`}
      style={{
        backgroundColor: palette.bg,
        color: palette.fg,
        borderColor: palette.accent,
      }}
      aria-hidden="true"
    >
      {initial}
    </span>
  );
}
