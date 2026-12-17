import type { CoverTheme } from "./catalog-repository";
import {
  PROFILE_COLOR_OPTIONS,
  type ProfileColor,
} from "./profile-repository";

/**
 * Handcrafted editorial storybook illustrations for catalog and child cards.
 * Warm, calm, pre-reader friendly art with subtle depth and zero looping motion.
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
        : "story");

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
          {/* Soft glowing sun */}
          <circle cx="288" cy="54" r="38" fill="#F8DF9E" opacity="0.55" />
          <circle cx="288" cy="54" r="24" fill="#F0C76E" />
          {/* Soft paper clouds */}
          <path d="M44 58C44 51 50 46 57 46C60 40 67 36 74 37C82 38 88 43 90 50C96 51 100 56 100 62H44V58Z" fill="#FFFDF8" opacity="0.88" />
          {/* Rolling botanical hills */}
          <path d="M0 156C66 124 148 122 224 146C276 162 320 158 360 142V225H0V156Z" fill="#CFE1D4" />
          <path d="M0 178C86 152 174 156 258 176C300 186 334 184 360 172V225H0V178Z" fill="#A6C7B3" />
          <path d="M0 202C110 186 230 190 360 202V225H0V202Z" fill="#82AE96" />
          {/* Botanical stem and paper-cut leaves */}
          <path d="M138 206C138 158 146 122 162 88" stroke="#244F44" strokeWidth="6" strokeLinecap="round" />
          <path d="M142 162C102 156 82 132 88 106C116 108 138 130 142 162Z" fill="#4E826D" />
          <path d="M148 138C186 128 208 108 204 82C176 84 154 106 148 138Z" fill="#6B9E88" />
          {/* Warm layered blossom */}
          <circle cx="162" cy="72" r="16" fill="#DE7E5D" />
          <circle cx="144" cy="84" r="15" fill="#E89A7D" />
          <circle cx="180" cy="84" r="15" fill="#E89A7D" />
          <circle cx="151" cy="101" r="15" fill="#DE7E5D" />
          <circle cx="173" cy="101" r="15" fill="#DE7E5D" />
          <circle cx="162" cy="86" r="12" fill="#F4CC72" />
          <circle cx="162" cy="86" r="5" fill="#DF9E46" />
          {/* Gentle monarch butterfly */}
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
          {/* Soft warm window glow */}
          <circle cx="96" cy="64" r="54" fill="#FFFDF8" opacity="0.65" />
          {/* Wooden table surface */}
          <rect x="0" y="170" width="360" height="55" fill="#E3D6C1" />
          <rect x="0" y="170" width="360" height="4" fill="#D4C3A8" />
          {/* Soft shadows on table */}
          <ellipse cx="98" cy="176" rx="40" ry="6" fill="#C9B79A" opacity="0.55" />
          <ellipse cx="182" cy="176" rx="48" ry="6" fill="#C9B79A" opacity="0.55" />
          <ellipse cx="268" cy="176" rx="46" ry="6" fill="#C9B79A" opacity="0.55" />
          {/* Montessori wooden geometric blocks */}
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
        {/* Open storybook pages */}
        <path d="M84 152C84 134 114 126 180 134V186C118 178 84 184 84 184V152Z" fill="#FFFDF9" stroke="#D9C7AE" strokeWidth="3" />
        <path d="M276 152C276 134 246 126 180 134V186C242 178 276 184 276 184V152Z" fill="#FAF5EA" stroke="#D9C7AE" strokeWidth="3" />
        {/* Warm bookmark & floating stars */}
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
