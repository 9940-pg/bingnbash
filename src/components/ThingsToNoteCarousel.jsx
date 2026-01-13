import { useEffect, useRef, useState } from "react";

const images = [
  "https://images.pexels.com/photos/587741/pexels-photo-587741.jpeg",
  "https://images.pexels.com/photos/1679825/pexels-photo-1679825.jpeg",
  "https://images.pexels.com/photos/313707/pexels-photo-313707.jpeg",
];

export default function ThingsToNoteCarousel() {
  const items = [
    {
      title: "Food & Beverages",
      desc: "Enjoy delicious in-theatre dining options at affordable prices!",
      link: "#food",
    },
    {
      title: "Screening",
      desc: "Bring your own OTT accounts and relive the theatre magic!",
      link: "#screening",
    },
    {
      title: "Cakes",
      desc: "Choose the perfect cake for your celebration from our selection.",
      link: "#cakes",
    },
    {
      title: "Bouquets",
      desc: "Add a beautiful rose bouquet to enhance your celebration.",
      link: "#bouquets",
    },
  ];

  const scrollRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);

  const [paused, setPaused] = useState(false);

  /* AUTO SCROLL */
  useEffect(() => {
    const el = scrollRef.current;
    let scroll = 0;
    const speed = 0.4;

    const animate = () => {
      if (!paused && el) {
        scroll += speed;
        if (scroll >= el.scrollWidth / 2) scroll = 0;
        el.scrollLeft = scroll;
      }
      requestAnimationFrame(animate);
    };

    animate();
  }, [paused]);

  /* DRAG SCROLL */
  const startDrag = (x) => {
    isDragging.current = true;
    startX.current = x;
    scrollStart.current = scrollRef.current.scrollLeft;
    setPaused(true);
  };

  const onDrag = (x) => {
    if (!isDragging.current) return;
    const walk = (x - startX.current) * 1.2;
    scrollRef.current.scrollLeft = scrollStart.current - walk;
  };

  const stopDrag = () => {
    isDragging.current = false;
    setPaused(false);
  };

  return (
    <section className="relative py-14 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 relative">

        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-12">
          <span className="text-gray-900">Things to </span>
          <span className="text-pink-600 font-serif italic">Note</span>
        </h2>

        {/* Fade edges */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-white to-transparent z-10" />

        {/* Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-16 overflow-hidden cursor-grab active:cursor-grabbing select-none"
          onMouseDown={(e) => startDrag(e.pageX)}
          onMouseMove={(e) => onDrag(e.pageX)}
          onMouseUp={stopDrag}
          onMouseLeave={stopDrag}
          onTouchStart={(e) => startDrag(e.touches[0].pageX)}
          onTouchMove={(e) => onDrag(e.touches[0].pageX)}
          onTouchEnd={stopDrag}
        >
          {[...items, ...items].map((item, i) => {
            const img = images[i % images.length];

            return (
              <a
                key={i}
                href={item.link}
                className="flex-shrink-0 w-60 flex flex-col items-center text-center group"
                onClick={(e) => {
                  if (isDragging.current) e.preventDefault();
                }}
              >
                <div className="w-32 h-32 rounded-full overflow-hidden mb-4 transition-transform duration-300 group-hover:scale-105">
                  <img
                    src={img}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <h3 className="text-xl font-semibold text-pink-600 mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
