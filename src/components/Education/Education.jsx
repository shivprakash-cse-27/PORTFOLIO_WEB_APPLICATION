import React from "react";
import { education } from "../../constants";

const Education = () => {
  const [visible, setVisible] = React.useState(false);
  const [position, setPosition] = React.useState({ x: 0, y: 0 });
  const divRef = React.useRef(null);

  const handleMouseMove = (e) => {
    const bounds = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - bounds.left, y: e.clientY - bounds.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      className="relative rounded-xl p-px overflow-hidden shadow-lg cursor-pointer"
      style={{ backgroundColor: "var(--color-surface)" }}
    >
      {/* Mouse-following glow */}
      <div
        className={`pointer-events-none blur-3xl rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-300 size-60 absolute z-0 transition-opacity duration-500 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        style={{ top: position.y - 120, left: position.x - 120 }}
      />

      <section
        id="education"
        className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-3"
      >
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2
            className="text-4xl font-bold"
            style={{ color: "var(--color-text-primary)" }}
          >
            EDUCATION
          </h2>
          <div
            className="w-32 h-1 mx-auto mt-4"
            style={{ backgroundColor: "var(--color-primary)" }}
          />
          <p
            className="mt-4 text-lg font-semibold"
            style={{ color: "var(--color-text-muted)" }}
          >
            My education has been a journey of learning and development. Here
            are the details of my academic background
          </p>
        </div>

        {/* Education Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute sm:left-1/2 left-0 transform -translate-x-1/2 sm:-translate-x-0 w-1 h-full"
            style={{ backgroundColor: "var(--color-timeline-line)" }}
          />

          {/* Education Entries */}
          {education.map((edu, index) => (
            <div
              key={edu.id}
              className={`flex flex-col sm:flex-row items-center mb-16 ${
                index % 2 === 0 ? "sm:justify-start" : "sm:justify-end"
              }`}
            >
              {/* Content Section */}
              <div
                className={`w-full sm:max-w-md p-4 sm:p-8 rounded-2xl shadow-2xl transition-transform duration-300 hover:scale-105 ${
                  index % 2 === 0 ? "sm:ml-0" : "sm:mr-0"
                } sm:ml-44 sm:mr-44 ml-8`}
                style={{
                  backgroundColor: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  boxShadow: "0 0 20px 1px var(--color-glow)",
                }}
              >
                {/* Flex container for image and text */}
                <div className="flex items-center space-x-6">
                  {/* School Logo/Image */}
                  <div className="w-24 rounded-full overflow-hidden">
                    <img
                      src={edu.img}
                      alt={edu.school}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Degree, School Name, and Date */}
                  <div className="flex flex-col justify-between">
                    <div>
                      <h3
                        className="text-xl sm:text-xl font-semibold"
                        style={{ color: "var(--color-text-primary)" }}
                      >
                        {edu.degree}
                      </h3>
                      <h4
                        className="text-md sm:text-sm"
                        style={{ color: "var(--color-text-secondary)" }}
                      >
                        {edu.school}
                      </h4>
                    </div>
                    <p
                      className="text-sm mt-2"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      {edu.date}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Education;
