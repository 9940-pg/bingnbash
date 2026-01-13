import { useEffect, useRef } from "react";

export default function ExperienceShowcase() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const glowRef = useRef(null);

  const features = [
    {
      title: "Dolby Atmos Sound",
      desc: "Feel every whisper, beat, and explosion with immersive theatre-grade surround sound.",
      icon: (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M3 10v4M7 6v12M11 3v18M15 6v12M19 10v4" />
        </svg>
      ),
    },
    {
      title: "4K Ultra HD",
      desc: "Enjoy crystal-clear visuals and rich colors on a massive cinematic screen.",
      icon: (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M7 15h2M11 15h2M15 15h2" />
        </svg>
      ),
    },
    {
      title: "Private Luxury",
      desc: "Your own theatre. Your people. Your movie. Zero distractions.",
      icon: (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M4 10h16M6 10v6M18 10v6M3 16h18" />
        </svg>
      ),
    },
  ];

  useEffect(() => {
    let rafId;
    let isActive = false;

    const isDesktop = window.innerWidth >= 768;
    const videoStrength = isDesktop ? 80 : 35;
    const glowStrength = isDesktop ? -60 : -25;

    const animate = () => {
      if (!isActive || !sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const progress = Math.min(Math.max(-rect.top / rect.height, 0), 1);

      if (videoRef.current) {
        videoRef.current.style.transform = `translateY(${progress * videoStrength}px) scale(1.12)`;
      }

      if (glowRef.current) {
        glowRef.current.style.transform = `translateY(${progress * glowStrength}px)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isActive = entry.isIntersecting;

        if (isActive) {
          videoRef.current?.play();
          rafId = requestAnimationFrame(animate);
        } else {
          cancelAnimationFrame(rafId);
          videoRef.current?.pause();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(sectionRef.current);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
<section
  ref={sectionRef}
  className="
    relative overflow-hidden
    px-6 py-16 md:py-15
    rounded-t-[4rem] sm:rounded-t-[3.5rem] md:rounded-t-[4rem]
    shadow-[0_-10px_30px_rgba(0,0,0,0.25)]
  "
>




  

      {/*  Parallax Video */}
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover will-change-transform"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/videos/party.mp4" type="video/mp4" />
      </video>

      {/* Cinematic overlays */}
     {/* Deep cinematic dark overlay */}
<div className="absolute inset-0 bg-black/500" />

{/* Color mood layer */}
<div className="absolute inset-0 bg-pink-950/45 mix-blend-multiply" />

{/* Subtle vignette for focus */}
<div className="absolute inset-0 bg-gradient-to-b from-black/200 via-transparent to-black/600" />

      {/* ✨ Parallax glow */}
      <div
        ref={glowRef}
        className="absolute inset-0 pointer-events-none will-change-transform"
      >
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-pink-300/40 blur-[140px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-pink-400/30 blur-[140px] rounded-full" />
      </div>

       {/* Content */}
      <div className="relative max-w-6xl mx-auto">
        {/* 👇 ONLY CHANGE: cards constrained to 70% width */}
        <div className="max-w-[70%] mx-auto">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((item, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-2xl
                  bg-white/25 backdrop-blur-md border border-pink-400/30 p-6
                  transition-all duration-300 shadow-lg hover:scale-[1.02]"
              >
                <div
                  className="absolute inset-0 pointer-events-none rounded-2xl
                  bg-gradient-to-tr from-pink-200 via-pink-300 to-white
                  opacity-0 group-hover:opacity-30 transition-opacity duration-500 blur-xl"
                />

                <div className="relative z-10 flex flex-col gap-3">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-lg
                    bg-pink-100 text-pink-600 transition-transform duration-300
                    group-hover:scale-105 group-hover:rotate-3"
                  >
                    {item.icon}
                  </div>

                  <h3 className="text-base font-semibold text-pink-500">
                    {item.title}
                  </h3>

                  <p className="text-xs text-white leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 flex justify-center">
          <a
            href="/book"
            className="inline-flex items-center justify-center gap-2
              rounded-full bg-pink-600 px-8 py-3 text-xs font-semibold text-white
              shadow-lg shadow-pink-600/40 transition-all duration-300
              hover:bg-pink-700 hover:scale-105"
          >
            Book Your Private Theatre
            <svg
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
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
          </a>
        </div>
      </div>
    </section>
  );
}
