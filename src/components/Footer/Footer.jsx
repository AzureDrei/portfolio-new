import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <span>RAFAEL BRIAN</span>
        <span>2026</span>
      </div>

      <div className="footer-main">
        <h2>RAFAEL.</h2>
      </div>

      <div className="footer-navigation">
        <div className="footer-column">
          <span className="footer-label">NAVIGATION</span>

          <a href="#home">01 — HOME</a>
          <a href="#about">02 — ABOUT</a>
          <a href="#projects">03 — PROJECTS</a>
          <a href="#skills">04 — SKILLS</a>
          <a href="#contact">05 — CONTACT</a>
        </div>

        <div className="footer-column">
          <span className="footer-label">SOCIAL</span>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            GITHUB ↗
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LINKEDIN ↗
          </a>
        </div>

        <div className="footer-column">
          <span className="footer-label">STACK</span>

          <span>REACT</span>
          <span>NODE.JS</span>
          <span>GSAP</span>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 RAFAEL BRIAN</span>
        <span>BUILT WITH REACT + GSAP</span>
      </div>
    </footer>
  );
}

export default Footer;
