const Hero = () => {
  return (
    <section id="cover">
      <div className="noise-overlay"></div>
      <div className="hero-visual"></div>
      <div className="shape shape-1"></div>
      <div className="shape shape-2"></div>
      <div className="shape shape-3"></div>

      <div className="container hero-content">
        <div className="hero-layout">
          <div className="hero-left">
            <span className="hero-greeting">Hi, I&apos;m</span>
            <h1>
              Adham <span className="gradient-text">Ahmed Darwish.</span>
            </h1>
            <p className="hero-subtitle">Agriculture student · Quality &amp; food safety</p>
            <p className="hero-title">
              Second-year Bachelor&apos;s student at Tanta University (expected graduation 2028).
              Based in Tanta, Gharbia, Egypt. Interested in QC, QA, food safety, HACCP, and GMP —
              seeking internship or entry-level opportunities.
            </p>
            <div className="hero-cta">
              <a href="#contact" className="btn btn-primary glow">
                Get in touch <i className="fa-solid fa-envelope" style={{ marginLeft: '8px' }}></i>
              </a>
              <a href="#experience" className="btn btn-outline">
                <i className="fa-solid fa-seedling" style={{ marginRight: '8px' }}></i>
                Experience
              </a>
            </div>
          </div>
          <div className="hero-right">
            <div className="social-vertical">
              <div className="social-line"></div>
              <a
                href="https://www.linkedin.com/in/adhamdarwish0554"
                target="_blank"
                rel="noreferrer"
                className="social-icon"
                aria-label="LinkedIn"
              >
                <i className="fa-brands fa-linkedin"></i>
              </a>
              <a
                href="https://wa.me/201009692949"
                target="_blank"
                rel="noreferrer"
                className="social-icon"
                aria-label="WhatsApp"
              >
                <i className="fa-brands fa-whatsapp"></i>
              </a>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=adhamdarwish0554@gmail.com"
                target="_blank"
                rel="noreferrer"
                className="social-icon"
                aria-label="Email"
              >
                <i className="fa-solid fa-envelope"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
