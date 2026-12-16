import type { PatternSymbol, PhonicsWordArt } from "../../montessori/montessori-curriculum";

export function NatureSymbolSvg({ symbol }: { symbol: PatternSymbol }) {
  return (
    <svg viewBox="0 0 80 80" className="nature-symbol-svg" aria-hidden="true">
      {symbol === "sun" && (
        <>
          <circle cx="40" cy="40" r="22" fill="#F2C864" />
          <circle cx="40" cy="40" r="30" fill="#F2C864" opacity="0.25" />
          <circle cx="40" cy="40" r="14" fill="#E6AE40" opacity="0.45" />
        </>
      )}
      {symbol === "leaf" && (
        <>
          <path d="M18 62C16 32 36 14 64 16C66 44 48 64 18 62Z" fill="#5A8F79" />
          <path d="M20 60L54 26" stroke="#244F44" strokeWidth="3.5" strokeLinecap="round" />
        </>
      )}
      {symbol === "flower" && (
        <>
          <circle cx="40" cy="22" r="12" fill="#DF8263" />
          <circle cx="57" cy="34" r="12" fill="#E89A7E" />
          <circle cx="51" cy="54" r="12" fill="#DF8263" />
          <circle cx="29" cy="54" r="12" fill="#E89A7E" />
          <circle cx="23" cy="34" r="12" fill="#DF8263" />
          <circle cx="40" cy="40" r="11" fill="#F4CE72" />
        </>
      )}
      {symbol === "cloud" && (
        <path
          d="M14 52C14 43 21 37 29 37C33 27 43 22 53 25C61 27 67 34 68 42C73 43 76 48 76 53H14V52Z"
          fill="#7CA5BE"
        />
      )}
      {symbol === "star" && (
        <path
          d="M40 12L48 30L68 32L53 45L57 65L40 55L23 65L27 45L12 32L32 30L40 12Z"
          fill="#E5B24C"
        />
      )}
      {symbol === "drop" && (
        <path
          d="M40 12C40 12 62 38 62 52C62 64 52 72 40 72C28 72 18 64 18 52C18 38 40 12 40 12Z"
          fill="#5E91AF"
        />
      )}
    </svg>
  );
}

export function PhonicsArtSvg({ art }: { art: PhonicsWordArt }) {
  return (
    <svg viewBox="0 0 120 120" className="phonics-art-svg" aria-hidden="true">
      <rect width="120" height="120" rx="26" fill="#FBF4E4" />
      {art === "bee" && (
        <>
          <ellipse cx="48" cy="44" rx="14" ry="18" transform="rotate(-24 48 44)" fill="#DCEBF2" />
          <ellipse cx="72" cy="44" rx="14" ry="18" transform="rotate(24 72 44)" fill="#DCEBF2" />
          <ellipse cx="60" cy="68" rx="28" ry="20" fill="#F0C45A" />
          <rect x="46" y="49" width="8" height="38" rx="4" fill="#2A3A32" />
          <rect x="62" y="49" width="8" height="38" rx="4" fill="#2A3A32" />
          <circle cx="80" cy="64" r="3" fill="#2A3A32" />
        </>
      )}
      {art === "star" && (
        <path
          d="M60 18L72 44L100 47L79 66L85 94L60 80L35 94L41 66L20 47L48 44L60 18Z"
          fill="#E9B952"
        />
      )}
      {art === "island" && (
        <>
          <rect y="76" width="120" height="44" rx="18" fill="#7CA7BF" />
          <path d="M22 82C30 62 90 62 98 82H22Z" fill="#E8C684" />
          <path d="M60 70C60 54 64 42 70 34" stroke="#7A5A3E" strokeWidth="6" strokeLinecap="round" />
          <path d="M70 36C52 30 42 36 38 44C52 44 62 42 70 36Z" fill="#5A8F79" />
          <path d="M70 36C86 28 96 34 100 44C86 44 76 42 70 36Z" fill="#4B7E68" />
        </>
      )}
      {art === "bear" && (
        <>
          <circle cx="36" cy="36" r="14" fill="#A67A5B" />
          <circle cx="84" cy="36" r="14" fill="#A67A5B" />
          <circle cx="60" cy="64" r="34" fill="#B88B6A" />
          <ellipse cx="60" cy="74" rx="16" ry="12" fill="#E5CBB3" />
          <circle cx="48" cy="56" r="4" fill="#2A3A32" />
          <circle cx="72" cy="56" r="4" fill="#2A3A32" />
          <ellipse cx="60" cy="70" rx="6" ry="4" fill="#3D2B22" />
        </>
      )}
      {art === "grapes" && (
        <>
          <path d="M60 22V36" stroke="#5A8F79" strokeWidth="5" strokeLinecap="round" />
          <path d="M60 28C72 20 82 24 84 32C74 34 66 32 60 28Z" fill="#5A8F79" />
          <circle cx="48" cy="48" r="12" fill="#856299" />
          <circle cx="72" cy="48" r="12" fill="#9A77AE" />
          <circle cx="40" cy="66" r="12" fill="#9A77AE" />
          <circle cx="60" cy="66" r="12" fill="#856299" />
          <circle cx="80" cy="66" r="12" fill="#9A77AE" />
          <circle cx="50" cy="84" r="12" fill="#856299" />
          <circle cx="70" cy="84" r="12" fill="#9A77AE" />
          <circle cx="60" cy="98" r="11" fill="#856299" />
        </>
      )}
      {art === "butterfly" && (
        <>
          <ellipse cx="42" cy="52" rx="22" ry="18" transform="rotate(-18 42 52)" fill="#E28858" />
          <ellipse cx="78" cy="52" rx="22" ry="18" transform="rotate(18 78 52)" fill="#E28858" />
          <ellipse cx="45" cy="74" rx="16" ry="13" transform="rotate(15 45 74)" fill="#ECA66C" />
          <ellipse cx="75" cy="74" rx="16" ry="13" transform="rotate(-15 75 74)" fill="#ECA66C" />
          <rect x="55" y="38" width="10" height="48" rx="5" fill="#2A4C40" />
        </>
      )}
      {art === "fish" && (
        <>
          <path d="M22 60L42 42V78L22 60Z" fill="#5E91AF" />
          <ellipse cx="66" cy="60" rx="30" ry="22" fill="#6DA0BD" />
          <circle cx="80" cy="55" r="4" fill="#FFFDF9" />
          <circle cx="81" cy="55" r="2" fill="#223029" />
        </>
      )}
      {art === "sun" && (
        <>
          <circle cx="60" cy="60" r="36" fill="#F4CE72" opacity="0.35" />
          <circle cx="60" cy="60" r="26" fill="#EBBF56" />
        </>
      )}
      {art === "moon" && (
        <path
          d="M72 26C52 30 38 48 42 68C46 88 64 98 84 92C68 90 56 76 56 58C56 44 62 32 72 26Z"
          fill="#E5B756"
        />
      )}
      {art === "turtle" && (
        <>
          <circle cx="88" cy="66" r="13" fill="#6F9D87" />
          <path d="M26 74C26 46 46 34 62 34C78 34 86 50 86 74H26Z" fill="#467A65" />
          <rect x="34" y="74" width="12" height="14" rx="6" fill="#6F9D87" />
          <rect x="66" y="74" width="12" height="14" rx="6" fill="#6F9D87" />
          <circle cx="92" cy="63" r="2.5" fill="#223029" />
        </>
      )}
    </svg>
  );
}
