import { useEffect, useState } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
  <header
  className={`fixed top-0 left-0 w-full z-[9999] transition-all duration-500
    ${
      scrolled
        ? "bg-gradient-to-r from-pink-400 via-pink-300 to-pink-500 animate-gradient-y backdrop-blur-xl shadow-xl"
        : "bg-transparent"
    }
  `}
>

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-pink-500 to-pink-700 flex items-center justify-center text-white font-black">
            B
          </div>
          <span className="text-white font-bold text-lg tracking-wide">
            Binge<span className="text-pink-500 font-serif italic">N</span>Bash
          </span>
        </div>

        {/* NAV LINKS (this is what you're missing) */}
        <nav className="md:flex items-center gap-10 text-sm font-semibold text-white">
          {["Home", "Occasions", "Theatres", "Gallery", "Contact"].map((item) => (
            <a
              key={item}
              href="#"
              className="relative group hover:text-white transition"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-pink-500 transition-all group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* CTA */}
   <button
  className="
    group relative overflow-hidden px-6 h-11 rounded-full font-bold text-white
    bg-gradient-to-r from-pink-500 to-pink-600
    hover:from-pink-700 hover:to-pink-800
    shadow-lg shadow-pink-900/40
    transition-all duration-300
  "
>
  {/* Shine animation */}
  <span
    className="
      absolute inset-0 -translate-x-full
      bg-gradient-to-r from-transparent via-white/30 to-transparent
      group-hover:translate-x-full
      transition-transform duration-700
    "
  />

  {/* Content */}
  <span className="relative z-10 flex items-center gap-2">
    Book Now

    {/* Arrow */}
    <svg
      className="h-4 w-4 transform transition-transform duration-300 group-hover:translate-x-1"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M13 5l7 7-7 7" />
    </svg>
  </span>
</button>


      </div>
    </header>
  );
}
