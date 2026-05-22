// src/components/Skills/Skills.jsx
import React from "react";
import { SkillsInfo } from "../../constants";
import Tilt from "react-parallax-tilt";

const Skills = () => (
  <section
    id="skills"
    className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans bg-skills-gradient clip-path-custom"
  >
    {/* Section Title */}
    <div className="text-center mb-8">
      <h2
        className="text-3xl sm:text-4xl font-bold"
        style={{ color: "var(--color-text-primary)" }}
      >
        SKILLS
      </h2>
      <div
        className="w-24 h-1 mx-auto mt-2"
        style={{ backgroundColor: "var(--color-primary)" }}
      />
      <p
        className="mt-4 text-lg font-semibold"
        style={{ color: "var(--color-text-muted)" }}
      >
        A collection of my technical skills and expertise honed through various
        projects and experiences
      </p>
    </div>

    {/* Skill Categories */}
    <div className="flex flex-wrap gap-1 lg:gap-5 py-10 justify-between">
      {SkillsInfo.map((category) => (
        <div
          key={category.title}
          className="card-surface px-6 sm:px-10 py-8 sm:py-6 mb-10 w-full sm:w-[48%] transition-all duration-300"
        >
          <h3
            className="text-2xl sm:text-3xl font-semibold mb-6 text-center"
            style={{ color: "var(--color-text-primary)" }}
          >
            {category.title}
          </h3>

          {/* Skill Items */}
          <Tilt
            key={category.title}
            tiltMaxAngleX={20}
            tiltMaxAngleY={20}
            perspective={1000}
            scale={1.05}
            transitionSpeed={1000}
            gyroscope={true}
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full">
              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center justify-center space-x-2 rounded-3xl py-2 px-2 sm:py-2 sm:px-2 text-center transition-all duration-200"
                  style={{
                    border: "1px solid var(--color-border)",
                    backgroundColor: "var(--color-surface-alt)",
                    boxShadow: "var(--shadow-inset)",
                  }}
                >
                  <img
                    src={skill.logo}
                    alt={`${skill.name} logo`}
                    className="w-6 h-6 sm:w-8 sm:h-8"
                  />
                  <span
                    className="text-xs sm:text-sm"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </Tilt>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
