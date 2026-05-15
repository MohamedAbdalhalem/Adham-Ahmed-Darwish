const About = () => {
  return (
    <section id="about">
      <div className="container">
        <div className="about-header">
          <div className="section-title">
            <i className="fa-solid fa-user" style={{ marginRight: '12px' }}></i>
            About Me
          </div>
        </div>

        <div className="about-layout">
          <div className="about-info">
            <h2 className="about-greeting">
              Hello, I&apos;m Adham Ahmed Darwish <span className="wave">👋</span>
            </h2>
            <p className="about-description about-text">
              Motivated second-year Agriculture student at Tanta University with a strong interest in
              Quality Control, Quality Assurance, Food Safety, HACCP, and GMP. Completed multiple
              quality-related training courses and gained leadership experience through student
              activities and HR volunteering roles.
            </p>
            <p className="about-description about-text">
              Skilled in communication, teamwork, organization, Microsoft Office, Canva, and basic web
              design. Seeking internship or entry-level opportunities to gain practical experience and
              contribute effectively in a professional work environment.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fa-solid fa-flask-vial"></i>
              </div>
              <h3>Quality &amp; safety</h3>
              <p>Training in HACCP, GMP, ISO 9001, food safety, QC, and QA.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fa-solid fa-people-group"></i>
              </div>
              <h3>Leadership &amp; HR</h3>
              <p>Head and member roles on the HR committee of the Food and Agriculture Model.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fa-solid fa-hand-holding-heart"></i>
              </div>
              <h3>Volunteering</h3>
              <p>Career center volunteering and student engagement at university.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fa-solid fa-laptop"></i>
              </div>
              <h3>Tools</h3>
              <p>Microsoft Office, Canva, and basic web design with HTML and CSS.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
