/**
 * Handcrafted calm paper-cut illustrations for sample catalog cards.
 * Helps pre-readers (under age 6) recognize each video visually without clutter or motion.
 */
export function VideoCover({ itemId }: { itemId: string }) {
  if (itemId === "sample-item-1") {
    return (
      <div className="video-cover" data-cover={itemId} aria-hidden="true">
        <svg viewBox="0 0 320 190" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="320" height="190" fill="#FBF5E8" />
          <circle cx="256" cy="46" r="24" fill="#F2D18B" />
          <path d="M0 144C62 118 134 114 206 136C252 150 288 148 320 134V190H0V144Z" fill="#DCE8DF" />
          <path d="M0 162C78 142 156 146 232 162C268 170 298 168 320 158V190H0V162Z" fill="#B8D2C2" />
          {/* Botanical stem and paper-cut leaves */}
          <path d="M126 168C126 130 132 102 146 76" stroke="#2F5D50" strokeWidth="5" strokeLinecap="round" />
          <path d="M129 138C98 132 82 112 86 92C108 94 126 112 129 138Z" fill="#5D8E7A" />
          <path d="M134 118C164 110 182 94 180 74C158 76 140 94 134 118Z" fill="#7AA894" />
          {/* Warm flower blossom */}
          <circle cx="146" cy="62" r="14" fill="#DF896B" />
          <circle cx="131" cy="72" r="13" fill="#E69E83" />
          <circle cx="161" cy="72" r="13" fill="#E69E83" />
          <circle cx="137" cy="86" r="13" fill="#DF896B" />
          <circle cx="155" cy="86" r="13" fill="#DF896B" />
          <circle cx="146" cy="74" r="10" fill="#F4CE7C" />
          {/* Gentle distant butterfly silhouette */}
          <ellipse cx="212" cy="78" rx="9" ry="7" transform="rotate(-22 212 78)" fill="#E4A36C" />
          <ellipse cx="225" cy="81" rx="8" ry="6" transform="rotate(24 225 81)" fill="#E4A36C" />
          <circle cx="219" cy="82" r="2.5" fill="#2F5D50" />
        </svg>
      </div>
    );
  }

  if (itemId === "sample-item-2") {
    return (
      <div className="video-cover" data-cover={itemId} aria-hidden="true">
        <svg viewBox="0 0 320 190" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="320" height="190" fill="#F4F1EA" />
          <rect x="0" y="148" width="320" height="42" fill="#E8E1D3" />
          {/* Soft Montessori wooden geometric shapes */}
          <circle cx="88" cy="112" r="36" fill="#DF896B" />
          <circle cx="88" cy="112" r="16" fill="#F6DFD5" />
          <path d="M160 54L204 148H116L160 54Z" fill="#5D8E7A" />
          <rect x="208" y="84" width="60" height="64" rx="14" fill="#7EA3B8" />
          <path d="M198 148C198 124 218 106 242 106C266 106 286 124 286 148H198Z" fill="#E9BE6F" />
          <circle cx="160" cy="40" r="9" fill="#E9BE6F" />
        </svg>
      </div>
    );
  }

  return (
    <div className="video-cover" data-cover={itemId} aria-hidden="true">
      <svg viewBox="0 0 320 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="190" fill="#F2F6F3" />
        <circle cx="160" cy="95" r="42" fill="#CFE0D6" />
        <path d="M148 76L182 95L148 114V76Z" fill="#2F5D50" />
      </svg>
    </div>
  );
}
