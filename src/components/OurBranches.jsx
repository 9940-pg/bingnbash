import { useRef } from "react";

export default function OurBranches() {
  const branches = [
    {
      name: "Hitec City",
      address:
        "Binge 'n Bash - Hitec City, 4th Floor, Meta Towers, Street#5, in front of Treeinn Hytechs hotel, Patrika Nagar, HITEC City, Hyderabad, Telangana, 500081",
      mapLink: "https://goo.gl/maps/your-link-hitec",
      mapEmbed:
        "https://maps.google.com/maps?q=HITEC%20City%20Hyderabad&t=&z=14&ie=UTF8&iwloc=&output=embed",
    },
    {
      name: "Miyapur",
      address:
        "Binge 'n Bash - Miyapur, 4th floor, Miyapur X Road, Mumbai Hwy, above Reliance Trends, opposite KS bakers, Indira Nagar Colony, Miyapur, Hyderabad, Telangana 500049",
      mapLink: "https://goo.gl/maps/your-link-miyapur",
      mapEmbed:
        "https://maps.google.com/maps?q=Miyapur%20Hyderabad&t=&z=14&ie=UTF8&iwloc=&output=embed",
    },
  ];

  /* Tilt logic */
  const handleMouseMove = (e, ref) => {
    const card = ref.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * 5;
    const rotateY = ((x - centerX) / centerX) * -5;

    card.style.transform = `perspective(500px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  };

  const handleMouseLeave = (ref) => {
    ref.current.style.transform =
      "perspective(500px) rotateX(0deg) rotateY(0deg) scale(1)";
  };

  return (
    <section
      className="relative mt-24 px-6 py-20"
      style={{
        background:
          "linear-gradient(to right, white 40%, #fde2ed 50%, #f7b6d8 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            <span className="text-white-900">Our </span>
            <span className="text-pink-600 font-serif italic">Branches</span>
          </h2>
        </div>

        {/* 👇 ONLY CHANGE: cards constrained to 70% width */}
        <div className="max-w-[70%] mx-auto">
          <div className="grid gap-8 md:grid-cols-2">
            {branches.map((branch, i) => {
              const cardRef = useRef(null);

              return (
                <div
                  key={i}
                  ref={cardRef}
                  onMouseMove={(e) => handleMouseMove(e, cardRef)}
                  onMouseLeave={() => handleMouseLeave(cardRef)}
                  className={`group relative overflow-hidden rounded-3xl
                    bg-white backdrop-blur-lg border border-white/20 p-7
                    transition-all duration-300 shadow-md animate-float-${i}`}
                >
                  {/* Hover glow */}
                  <div
                    className="absolute inset-0 pointer-events-none rounded-3xl
                    bg-gradient-to-tr from-pink-50 via-pink-100 to-white
                    opacity-0 group-hover:opacity-40 transition-opacity duration-500 blur-xl"
                  />

                  <div className="relative z-10 flex flex-col gap-4">
                    {/* Top row */}
                    <div className="flex items-start justify-between gap-4">
                      {/* Left */}
                      <div>
                        <div
                          className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl
                          bg-pink-100 text-pink-600 transition-transform duration-500
                          group-hover:scale-110 group-hover:rotate-6"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            className="h-6 w-6"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                          >
                            <path d="M12 21s-6-5.3-6-10a6 6 0 1112 0c0 4.7-6 10-6 10z" />
                            <circle cx="12" cy="11" r="2.5" />
                          </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {branch.name}
                        </h3>
                      </div>

                      {/* Right : Map Preview */}
                      <a
                        href={branch.mapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-20 w-28 rounded-xl overflow-hidden
                          border border-white/30 bg-white
                          transition-transform duration-500 group-hover:scale-105"
                      >
                        <iframe
                          src={branch.mapEmbed}
                          className="h-full w-full"
                          loading="lazy"
                        />
                      </a>
                    </div>

                    {/* Address */}
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {branch.address}
                    </p>

                    {/* Book button */}
                    <a
                      href={`/book?branch=${branch.name}`}
                      className="mt-4 inline-flex w-fit items-center justify-center
                        rounded-full bg-pink-600 px-6 py-2.5 text-sm font-semibold text-white
                        shadow-sm transition-all duration-300 hover:bg-pink-700 hover:scale-105"
                    >
                      Book at this branch
                    </a>

                    {/* Map link */}
                    <a
                      href={branch.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-pink-600 opacity-80
                        group-hover:opacity-100 transition-all"
                    >
                      See on map <span>→</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
