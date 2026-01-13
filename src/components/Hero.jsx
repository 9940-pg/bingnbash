import { useEffect, useState } from "react";

/* Celebration / Party Images */
const images = [
  "https://images.pexels.com/photos/587741/pexels-photo-587741.jpeg",
  "https://images.pexels.com/photos/1679825/pexels-photo-1679825.jpeg",
  "https://images.pexels.com/photos/313707/pexels-photo-313707.jpeg"
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  /* Slider */
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % images.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  /* Parallax */
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
<section
  className="
    relative overflow-hidden bg-white text-white
    min-h-[75vh] sm:min-h-[85vh] md:min-h-screen
    rounded-b-[4rem] sm:rounded-b-[3rem] md:rounded-b-[5rem]
    shadow-[0_20px_60px_rgba(0,0,0,0.35),0_-10px_30px_rgba(0,0,0,0.25)]
  "
>






      {/* Background Slider */}
   <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">

        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt=""
            aria-hidden
            loading={i === 0 ? "eager" : "lazy"}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out ${
              active === i ? "opacity-100" : "opacity-0"
            }`}
            style={{
              transform: `scale(1.08) translateY(${scrollY * 0.15}px)`,
            }}
          />
        ))}
      </div>
     

     {/* Overlay */}
<div
  className="absolute inset-0 bg-gradient-to-b 
             from-[#221019]/60 
             via-[#221019]/30 
             to-[#221019]/65"
  style={{ transform: `translateY(${scrollY * 0.08}px)` }}
/>


      {/* Content */}
      <div
        className="relative z-10 flex flex-col items-center text-center px-6 pt-28 pb-10"
        style={{ transform: `translateY(${scrollY * -0.04}px)` }}
      >
        {/* Badge */}
        <div className="mb-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-pink-700 animate-pulse" />
          <span className="text-[10px] font-bold uppercase tracking-[0.15em]">
            Premium Private Experience
          </span>
        </div>

        {/* Heading */}
        <h1 className="max-w-4xl text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
          Book Your Private{" "}
          <span className="block">
            <span className="relative font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-pink-600">
              Celebration
            </span>{" "}
            Theatre
          </span>
        </h1>

        {/* Subheading */}
        <p className="mt-6 max-w-2xl text-sm md:text-base text-white">
          Experience the exclusive world of private cinema with plush seating,
          gourmet dining, and 100% privacy for your most special moments.
        </p>

        {/* CTA */}
    <div className="mt-10 flex gap-3 sm:gap-4 px-4 sm:px-0">
  <button className="group relative overflow-hidden px-6 sm:px-10 h-12 sm:h-14 rounded-full 
                     bg-gradient-to-r from-pink-500 to-pink-600 
                     hover:from-pink-700 hover:to-pink-800 
                     transition-all font-bold shadow-xl shadow-pink-900/40 flex items-center justify-center gap-2">
    Book Your Slot
    {/* Arrow */}
    <span className="inline-block transform transition-transform duration-300 group-hover:translate-x-2">
      ➔
    </span>

    {/* Background hover effect */}
    <span className="absolute inset-0 bg-white/20 blur-3xl opacity-0 group-hover:opacity-40 
                     transform -translate-x-20 rotate-45 transition-all" />
  </button>

  <button className="px-6 sm:px-10 h-12 sm:h-14 rounded-full border border-white/20 bg-white/5 
                     hover:bg-white/10 backdrop-blur transition font-bold">
    Explore Packages
  </button>
</div>

      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 h-24 w-full bg-gradient-to-t from-black/60 to-transparent rounded-b-[3rem] md:rounded-b-[5rem]" />

    </section>
  );
}


