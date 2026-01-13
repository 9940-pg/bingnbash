import React from "react";

const ExperienceCard = ({ experience }) => {
  return (
    <div className="group overflow-hidden rounded-2xl bg-white shadow-md transition hover:shadow-xl">
      {/* Image */}
      <div className="relative h-56 w-full overflow-hidden">
        <img
          src={experience.image}
          alt={experience.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-xl font-semibold text-gray-900">
          {experience.title}
        </h3>

        <p className="mt-2 text-sm text-gray-600">
          {experience.shortDescription}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <div>
            <p className="text-lg font-bold text-indigo-600">
              ₹{experience.price}
            </p>
            <p className="text-xs text-gray-500">
              {experience.duration}
            </p>
          </div>

          <button className="rounded-full bg-indigo-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-indigo-700">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExperienceCard;
