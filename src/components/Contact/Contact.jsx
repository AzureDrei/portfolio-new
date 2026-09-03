import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Contact.css";

gsap.registerPlugin(ScrollTrigger);

function Contact() {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-label", {
        scrollTrigger: {
          trigger: ".contact",
          start: "top 75%",
        },
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      });

      gsap.from(".contact-heading", {
        scrollTrigger: {
          trigger: ".contact",
          start: "top 70%",
        },
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".contact-description", {
        scrollTrigger: {
          trigger: ".contact-links",
          start: "top 85%",
        },
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      });

      gsap.from(".contact-link", {
        scrollTrigger: {
          trigger: ".contact-links",
          start: "top 85%",
        },
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out",
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="contact">
      <div className="contact-label">
        <span>(06)</span>
        <span>GET IN TOUCH</span>
      </div>

      <div className="contact-content">
        <h2 className="contact-heading">
          LET'S
          <br />
          BUILD.
        </h2>

        <p className="contact-description">
          I'm open to new opportunities, freelance projects, and collaborations.
          If you have an idea or a project in mind, let's talk.
        </p>
      </div>

      <div className="contact-links">
        <a href="mailto:your@email.com" className="contact-link">
          <span>EMAIL</span>
          <span>↗</span>
        </a>

        <a
          href="https://github.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-link"
        >
          <span>GITHUB</span>
          <span>↗</span>
        </a>

        <a
          href="https://www.linkedin.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-link"
        >
          <span>LINKEDIN</span>
          <span>↗</span>
        </a>
      </div>
    </section>
  );
}

export default Contact;
