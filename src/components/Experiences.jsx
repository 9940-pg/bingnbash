import React from "react";
import ExperienceCard from "./ExperienceCard";
import { experiences } from "../data/experiences";

const Experiences = () => {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      {/* Section Header */}
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          Explore Experiences
        </h2>
        <p className="mt-3 text-gray-600">
          Handpicked house party experiences curated just for you
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {experiences.map((experience) => (
          <ExperienceCard
            key={experience.id}
            experience={experience}
          />
        ))}
      </div>
    </section>
  );
};

export default Experiences;
