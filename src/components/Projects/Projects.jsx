import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Projects.css";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: "01",
    title: "CLIMAFIT",
    category: "WEATHER APPLICATION",
    year: "2026",
    image: "/projects/climafit.webp",
    description: "Weather application built with JavaScript and a weather API.",
  },
  {
    number: "02",
    title: "ENROLLMENT SYSTEM",
    category: "REACT APPLICATION",
    year: "2026",
    image: "/projects/enrollment.webp",
    description:
      "Student enrollment system built with React and Redux Toolkit.",
  },
  {
    number: "03",
    title: "PAYNEAR",
    category: "WEB APPLICATION",
    year: "2026",
    image: "/projects/paynear.webp",
    description: "Nearby payment and marketplace application.",
  },
  {
    number: "04",
    title: "NEARMAP",
    category: "INTERACTIVE MAP",
    year: "2026",
    image: "/projects/nearmap.webp",
    description: "Interactive location-based map application.",
  },
  {
    number: "05",
    title: "DISCOVERYMAP",
    category: "INTERACTIVE MAP",
    year: "2026",
    image: "/projects/discoverymap.webp",
    description: "Interactive discovery and location platform.",
  },
  {
    number: "06",
    title: "PORTFOLIO",
    category: "WEB DEVELOPMENT",
    year: "2026",
    image: "/projects/portfolio.webp",
    description: "Personal portfolio focused on interactive web experiences.",
  },
];

function Projects() {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".projects-header", {
        scrollTrigger: {
          trigger: ".projects",
          start: "top 75%",
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(".project-card", {
        scrollTrigger: {
          trigger: ".project-grid",
          start: "top 75%",
        },
        y: 80,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="projects">
      <div className="projects-intro">
        <div className="projects-header">
          <div className="projects-intro-top">
            <span>02 — SELECTED WORK</span>
          </div>
        </div>

        <div className="projects-intro-content">
          <div>
            <h2 className="projects-heading">Projects.</h2>

            <span className="projects-year">©2026</span>
          </div>

          <p className="projects-description">
            A selection of websites, applications, and interactive experiences
            I've built while exploring modern web development.
          </p>
        </div>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-meta">
              <span>{project.number}</span>
              <span>{project.category}</span>
            </div>

            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>

            <div className="project-info">
              <div className="project-title">
                <h3>{project.title}</h3>
                <span>/ {project.year}</span>
              </div>

              <div className="project-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
