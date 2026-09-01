import { useState, useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import "./Skills.css";

const skillGroups = [
  {
    number: "01",
    title: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    number: "02",
    title: "Backend",
    skills: ["Node.js", "Express.js"],
  },
  {
    number: "03",
    title: "Database",
    skills: ["MongoDB"],
  },
  {
    number: "04",
    title: "Libraries & Tools",
    skills: ["Git", "GitLab", "GitHub", "REST API", "Redux Toolkit", "Leaflet"],
  },
  {
    number: "05",
    title: "Automation",
    skills: ["Zapier", "n8n"],
  },
];

function Skills() {
  const [openIndex, setOpenIndex] = useState(null);

  const contentRefs = useRef([]);

  const handleToggle = (index) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  useLayoutEffect(() => {
    contentRefs.current.forEach((content, index) => {
      if (!content) return;

      if (index === openIndex) {
        gsap.fromTo(
          content,
          {
            height: 0,
            opacity: 0,
          },
          {
            height: "auto",
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
          },
        );
      } else {
        gsap.to(content, {
          height: 0,
          opacity: 0,
          duration: 0.4,
          ease: "power2.inOut",
        });
      }
    });
  }, [openIndex]);

  return (
    <section className="skills">
      {/* Section heading */}

      <div className="skills-intro">
        <div className="skills-separator">
          <span>(05)</span>
          <span>TECHNOLOGIES</span>
        </div>

        <div className="skills-intro-content">
          <h2 className="skills-heading">Skills.</h2>

          <p className="skills-description">
            Technologies and tools I use to build modern, responsive, and
            interactive web experiences.
          </p>
        </div>
      </div>

      <div className="skills-list">
        {skillGroups.map((group, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              className={`skill-item ${isOpen ? "is-open" : ""}`}
              key={group.number}
            >
              <button
                className="skill-header"
                onClick={() => handleToggle(index)}
                aria-expanded={isOpen}
              >
                <div className="skill-title">
                  <span className="skill-number">{group.number}</span>

                  <span>{group.title}</span>
                </div>

                <span className="skill-toggle">{isOpen ? "−" : "+"}</span>
              </button>

              <div
                className="skill-content"
                ref={(element) => {
                  contentRefs.current[index] = element;
                }}
              >
                <div className="skill-content-inner">
                  {group.skills.map((skill) => (
                    <span className="skill-name" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Skills;
