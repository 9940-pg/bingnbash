import { useRef } from "react";

export default function Occasions() {
  const occasions = [
    {
      title: "Birthday Celebrations",
      desc: "Private screenings, themed décor and your favorite film, crafted exclusively for you.",
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M3 10h18M5 10v10a2 2 0 002 2h10a2 2 0 002-2V10"/>
          <path d="M12 2v8M8 6l4 4 4-4"/>
        </svg>
      )
    },
    {
      title: "Anniversaries",
      desc: "An intimate theatre experience designed for love, memories and unforgettable moments.",
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M12 21s-7-4.5-9-8.5A5.5 5.5 0 0112 5a5.5 5.5 0 019 7.5C19 16.5 12 21 12 21z"/>
        </svg>
      )
    },
    {
      title: "Parties & Events",
      desc: "Host private parties, corporate events and celebrations in total cinematic luxury.",
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M3 21h18"/>
          <path d="M5 21V8l7-5 7 5v13"/>
          <path d="M9 21v-6h6v6"/>
        </svg>
      )
    }
  ];

  // Function to handle tilt
  const handleMouseMove = (e, ref) => {
    const card = ref.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * 5; // tilt max 5 deg
    const rotateY = ((x - centerX) / centerX) * -5;
    card.style.transform = `perspective(500px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  };

  const handleMouseLeave = (ref) => {
    const card = ref.current;
    card.style.transform = `perspective(500px) rotateX(0deg) rotateY(0deg) scale(1)`;
  };

  return (
    <section  className="bg-white mt-16 flex justify-center  px-6">
      <div className="w-[70%] grid gap-8 md:grid-cols-3">
        {occasions.map((item, i) => {
          const cardRef = useRef(null);
          return (
            <div
              key={i}
              ref={cardRef}
              className={`group relative overflow-hidden rounded-3xl
              bg-white/50 backdrop-blur-lg border border-white/20 p-6
              transition-all duration-300 shadow-md animate-float-${i}`}
              onMouseMove={(e) => handleMouseMove(e, cardRef)}
              onMouseLeave={() => handleMouseLeave(cardRef)}
            >
              {/* Animated gradient overlay */}
              <div className="absolute inset-0 pointer-events-none rounded-3xl
                bg-gradient-to-tr from-pink-50 via-pink-100 to-white
                opacity-0 group-hover:opacity-40 transition-opacity duration-500 blur-xl" />

              <div className="relative z-10 flex flex-col items-center text-center">
                {/* Icon with hover motion */}
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl
                  bg-pink-100 text-pink-600 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                  {item.icon}
                </div>

                <h3 className="text-base font-semibold text-gray-900 mb-1">{item.title}</h3>

                <p className="text-xs text-gray-600 mb-4">{item.desc}</p>

                <div className="flex items-center gap-2 text-sm font-medium text-pink-600 opacity-80 group-hover:opacity-100 transition-all">
                  Explore <span>→</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Floating animation keyframes */}
      <style jsx>{`
        @keyframes float0 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        @keyframes float1 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes float2 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        .animate-float-0 { animation: float0 4s ease-in-out infinite; }
        .animate-float-1 { animation: float1 4s ease-in-out infinite; }
        .animate-float-2 { animation: float2 4s ease-in-out infinite; }
      `}</style>
    </section>
  );
}
