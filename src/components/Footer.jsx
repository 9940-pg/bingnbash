export default function Footer() {
  return (
    <footer className="relative overflow-hidden text-gray-800">

      {/* 🎨 Animated gradient background */}
      <div
        className="
          absolute inset-0
          bg-gradient-to-b from-pink-400 via-pink-300 to-pink-500
          animate-gradient-y
        "
      />

      {/* ✨ Glowing blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/3 w-[380px] h-[380px] bg-pink-500 opacity-30 blur-[160px] rounded-full" />
        <div className="absolute bottom-0 right-10 w-[320px] h-[320px] bg-pink-400 opacity-35 blur-[160px] rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <h3 className="text-xl font-extrabold tracking-tight text-white">
              Private<span className="text-pink-600 font-serif italic">Cinema</span>
            </h3>
            <p className="mt-3 text-sm text-white leading-relaxed max-w-xs">
              Luxury private theatres designed for unforgettable cinematic moments,
              celebrations, and premium experiences.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest text-pink-600 uppercase mb-4">
              Explore
            </h4>
            <ul className="space-y-3 text-sm text-white">
              {["Home", "Experiences", "Packages", "Gallery", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-pink-500 transition-colors">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest text-pink-600 uppercase mb-4">
              Support
            </h4>
            <ul className="space-y-3 text-sm text-white">
              {["FAQs", "Booking Policy", "Cancellation", "Privacy Policy"].map(
                (item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-pink-500 transition-colors">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest text-pink-600 uppercase mb-4">
              Follow Us
            </h4>

            <div className="flex gap-3 mb-6">
              {[
                { name: "Instagram", icon: (
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                    <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 5a5 5 0 100 10 5 5 0 000-10zm6.5-.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                  </svg>
                )},
                { name: "Facebook", icon: (
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                    <path d="M13 9h3V6h-3c-2.2 0-4 1.8-4 4v3H6v3h3v6h3v-6h3l1-3h-4v-3c0-.6.4-1 1-1z" />
                  </svg>
                )},
                { name: "YouTube", icon: (
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                    <path d="M21.6 7.2a3 3 0 00-2.1-2.1C17.6 4.6 12 4.6 12 4.6s-5.6 0-7.5.5a3 3 0 00-2.1 2.1A31.4 31.4 0 002 12a31.4 31.4 0 00.4 4.8 3 3 0 002.1 2.1c1.9.5 7.5.5 7.5.5s5.6 0 7.5-.5a3 3 0 002.1-2.1A31.4 31.4 0 0022 12a31.4 31.4 0 00-.4-4.8zM10 15.5V8.5l6 3.5-6 3.5z" />
                  </svg>
                )}
              ].map((social) => (
                <a
                  key={social.name}
                  href="#"
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full
                    bg-white/60 backdrop-blur-md text-pink-600
                    hover:bg-pink-500 hover:text-white
                    transition-all duration-300 hover:scale-105"
                >
                  {social.icon}
                </a>
              ))}
            </div>

            <div className="text-xs text-white space-y-1">
              <p>© 2026 PrivateCinema. All rights reserved.</p>
              <p>Designed with for cinematic experiences</p>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
