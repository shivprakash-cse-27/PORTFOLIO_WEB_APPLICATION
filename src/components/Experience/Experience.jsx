import React from "react";
import { experiences } from "../../constants"; // Import your data

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold" style={{ color: "var(--color-text-primary)" }}>EXPERIENCE</h2>
        <div className="w-32 h-1 mx-auto mt-4" style={{ backgroundColor: "var(--color-primary)" }}></div>
        <p className="mt-4 text-lg font-semibold" style={{ color: "var(--color-text-muted)" }}>
          A collection of my work experience and the roles I have taken in
          various organizations
        </p>
      </div>

      {/* Experience Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute sm:left-1/2 left-0 transform -translate-x-1/2 sm:-translate-x-0 w-1 h-full" style={{ backgroundColor: "var(--color-border)" }}></div>

        {/* Experience Entries */}
        {experiences.map((experience, index) => (
          <div
            key={experience.id}
            className={`flex flex-col sm:flex-row items-center mb-16 ${
              index % 2 === 0 ? "sm:justify-end" : "sm:justify-start"
            }`}
          >
            {/* Content Section */}
            <div
              className={`card-surface w-full sm:max-w-md p-6 sm:p-8 ${
                index % 2 === 0 ? "sm:ml-0" : "sm:mr-0"
              } sm:ml-44 sm:mr-44 ml-8 transform transition-all duration-300 hover:scale-105`}
            >
              {/* Flex container for image and text */}
              <div className="flex items-center space-x-6">
                {/* Company Logo/Image */}
                <div className="w-16 h-16 bg-white rounded-md overflow-hidden flex-shrink-0">
                  <img
                    src={experience.img}
                    alt={experience.company}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Role, Company Name, and Date */}
                <div className="flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-semibold" style={{ color: "var(--color-text-primary)" }}>
                      {experience.role}
                    </h3>
                    <h4 className="text-md sm:text-sm" style={{ color: "var(--color-text-secondary)" }}>
                      {experience.company}
                    </h4>
                  </div>
                  {/* Date at the bottom */}
                  <p className="text-sm mt-2" style={{ color: "var(--color-text-muted)" }}>{experience.date}</p>
                </div>
              </div>

              <p className="mt-4" style={{ color: "var(--color-text-secondary)" }}>{experience.desc}</p>
              <div className="mt-4">
                <h5 className="font-medium" style={{ color: "var(--color-text-primary)" }}>Skills:</h5>
                <ul className="flex flex-wrap mt-2">
                  {experience.skills.map((skill, index) => (
                    <li
                      key={index}
                      className="px-4 py-1 text-xs sm:text-sm rounded-lg mr-2 mb-2 border"
                      style={{ 
                        backgroundColor: "var(--color-primary-light)",
                        color: "var(--color-primary)",
                        borderColor: "var(--color-border)"
                      }}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
