/**
 * One paper plane flies diagonally from the bottom corner to the
 * top corner when a visitor enters the site (CEO addition,
 * 2026-12-19). Pure CSS animation, server-rendered markup, so it
 * works identically in the static export. Pointer-events none,
 * fixed position: never blocks clicks, never shifts layout.
 * Respects prefers-reduced-motion.
 */
export default function FlyingPlane() {
  return (
    <>
      <style>{`
        @keyframes plane-fly {
          0% {
            transform: translate3d(-12vw, 12vh, 0) rotate(38deg) scale(0.85);
            opacity: 0;
          }
          8% { opacity: 1; }
          45% {
            transform: translate3d(42vw, -42vh, 0) rotate(42deg) scale(1);
            opacity: 1;
          }
          55% {
            transform: translate3d(54vw, -54vh, 0) rotate(40deg) scale(1.02);
            opacity: 1;
          }
          92% { opacity: 1; }
          100% {
            transform: translate3d(112vw, -112vh, 0) rotate(44deg) scale(0.9);
            opacity: 0;
          }
        }
        @keyframes plane-bob {
          0%, 100% { transform: translateY(0) rotate(-2deg); }
          50% { transform: translateY(-7px) rotate(2deg); }
        }
        @keyframes plane-trail {
          0% { opacity: 0; }
          15% { opacity: 0.55; }
          85% { opacity: 0.35; }
          100% { opacity: 0; }
        }
        .flying-plane {
          position: fixed;
          left: 0;
          bottom: 0;
          z-index: 40;
          pointer-events: none;
          animation: plane-fly 4.6s cubic-bezier(0.45, 0.05, 0.35, 1) 0.7s both;
          will-change: transform, opacity;
        }
        .flying-plane-inner {
          animation: plane-bob 0.9s ease-in-out infinite;
          filter: drop-shadow(0 10px 16px rgba(0, 0, 0, 0.22));
        }
        .flying-plane-trail {
          animation: plane-trail 4.6s ease-in-out 0.7s both;
        }
        @media (prefers-reduced-motion: reduce) {
          .flying-plane, .flying-plane-inner, .flying-plane-trail {
            animation: none !important;
            opacity: 0 !important;
          }
        }
      `}</style>
      <div className="flying-plane" aria-hidden="true" data-flying-plane>
        <div className="flying-plane-inner">
          <svg
            width="56"
            height="56"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="size-11 sm:size-14"
          >
            {/* dashed flight trail behind the plane */}
            <path
              className="flying-plane-trail"
              d="M2.5 21.5c2.5-1 4.5-2.6 6-4.8"
              stroke="#29835F"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeDasharray="0.1 2.6"
            />
            {/* paper plane (send icon geometry) */}
            <path
              d="M22 2 11 13"
              stroke="#29835F"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M22 2 15 22l-4-9-9-4 20-7Z"
              fill="#43C98A"
              stroke="#29835F"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </>
  );
}
