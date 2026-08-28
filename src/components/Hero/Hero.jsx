import { useLayoutEffect } from "react";
import gsap from "gsap";
import "./Hero.css";

function Hero() {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(".hero-intro", {
        y: 40,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
      })
        .from(
          ".hero-name",
          {
            y: 100,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.4",
        )
        .from(
          ".hero-title",
          {
            y: 40,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.5",
        )
        .from(
          ".hero-description",
          {
            y: 30,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.4",
        )
        .from(
          ".hero-bottom",
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.3",
        );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-intro">HELLO, I'M</p>

        <h1 className="hero-name">RAFAEL BRIAN</h1>

        <h2 className="hero-title">FULL STACK WEB DEVELOPER</h2>

        <p className="hero-description">
          I build modern, responsive and interactive web experiences.
        </p>
      </div>

      <div className="hero-bottom">
        <span>PORTFOLIO — 2026</span>
        <span>SCROLL ↓</span>
      </div>
    </section>
  );
}

export default Hero;
