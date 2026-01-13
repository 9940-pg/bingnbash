import { useEffect, useState } from "react";

export default function PromoPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const lastSeen = localStorage.getItem("bnb_promo_last_seen");
    const now = Date.now();

    // 24 hours
    const oneDay = 24 * 60 * 60 * 1000;

    if (!lastSeen || now - Number(lastSeen) > oneDay) {
      const timer = setTimeout(() => {
        setOpen(true);
      }, 3000); // ⏱ 3s delay

      return () => clearTimeout(timer);
    }
  }, []);

  const closePopup = () => {
    localStorage.setItem("bnb_promo_last_seen", Date.now().toString());
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center">
      {/* Backdrop */}
      <div
        onClick={closePopup}
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
      />

      {/* Card */}
      <div
        className="
          relative z-10 w-[92%] max-w-xl overflow-hidden rounded-3xl
          bg-gradient-to-br from-pink-400 via-pink-300 to-pink-500
          shadow-2xl shadow-pink-900/40
          animate-scale-in
        "
      >
        {/* Close */}
        <button
          onClick={closePopup}
          className="absolute top-4 right-4 h-9 w-9 rounded-full
          bg-white/20 text-white hover:bg-white/30 transition"
        >
          ✕
        </button>

        {/* Content */}
        <div className="p-8 text-center text-white">

          {/* Logo (matched to navbar) */}
          <div className="mb-4 flex justify-center">
            <div className="h-14 w-14 rounded-full bg-gradient-to-br from-pink-500 to-pink-700 flex items-center justify-center font-black text-xl shadow-lg">
              B
            </div>
          </div>

          <h3 className="text-2xl font-extrabold mb-2">
            Get Flat <span className="text-pink-200">₹400 OFF</span>
          </h3>

          <p className="text-sm opacity-90 mb-6">
            On bookings above ₹4000 · Limited time offer
          </p>

          {/* Coupon */}
          <div
            className="
              mx-auto mb-6 w-fit rounded-xl
              bg-white/20 border border-white/30
              px-6 py-3 text-lg font-bold tracking-widest
              backdrop-blur-sm
            "
          >
            FLAT400
          </div>

          {/* CTA */}
          <a
            href="/book"
            onClick={closePopup}
            className="
              group inline-flex items-center justify-center gap-2
              h-11 px-8 rounded-full font-bold text-white
              bg-gradient-to-r from-pink-500 to-pink-600
              hover:from-pink-700 hover:to-pink-800
              shadow-lg shadow-pink-900/40
              transition-all duration-300 hover:scale-105
            "
          >
            Book Now
            <svg
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14" />
              <path d="M13 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>

      {/* Animation (CDN-safe) */}
      <style>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9) translateY(10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        .animate-scale-in {
          animation: scale-in 0.35s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
