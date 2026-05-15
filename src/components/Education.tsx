const Education = () => {
  return (
    <section id="education">
      <div className="container">
        <div className="section-title">
          <i className="fa-solid fa-graduation-cap" style={{ marginRight: '12px' }}></i>
          Education
        </div>
        <div className="about-grid">
          <div>
            <div className="edu-item">
              <div className="edu-year">
                <i className="fa-solid fa-calendar-days" style={{ marginRight: '6px' }}></i>
                Expected graduation · 2028
              </div>
              <div className="edu-degree">Bachelor&apos;s degree in Agriculture</div>
              <div className="edu-school">
                <i className="fa-solid fa-school" style={{ marginRight: '6px' }}></i>
                Tanta University, Egypt
              </div>
              <p
                style={{
                  marginTop: '12px',
                  fontSize: '0.95rem',
                  color: 'var(--color-text-muted)',
                  lineHeight: 1.6,
                }}
              >
                <i className="fa-solid fa-location-dot" style={{ marginRight: '8px' }}></i>
                Tanta, Gharbia, Egypt
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
