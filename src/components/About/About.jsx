import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./About.css";

gsap.registerPlugin(ScrollTrigger);

function About() {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".about",
          start: "top 75%",
        },
      });

      tl.from(".about-label", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      })
        .from(
          ".about-heading",
          {
            y: 80,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.4",
        )
        .from(
          ".about-description",
          {
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.5",
        );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="about">
      <div className="about-top">
        <span className="about-label">01 — ABOUT</span>
        <span className="about-category">WHO I AM</span>
      </div>

      <div className="about-content">
        <h2 className="about-heading">
          I BUILD DIGITAL
          <br />
          EXPERIENCES THAT
          <br />
          ARE FUNCTIONAL,
          <br />
          RESPONSIVE, AND
          <br />
          BUILT TO LAST.
        </h2>

        <div className="about-description">
          <p>
            I'm a web developer with a background in research, web design, and
            digital experiences.
          </p>

          <p>
            I enjoy turning ideas into responsive, interactive websites while
            continuously learning and exploring new technologies.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
