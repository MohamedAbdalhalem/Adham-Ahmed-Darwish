const WorkExperience = () => {
  return (
    <section id="experience">
      <div className="container">
        <div className="section-title">
          <i className="fa-solid fa-hand-holding-heart" style={{ marginRight: '12px' }}></i>
          Experience &amp; volunteering
        </div>
        <div className="about-grid">
          <div>
            <div className="work-exp-item">
              <div className="work-exp-year">
                <i className="fa-solid fa-calendar-days" style={{ marginRight: '6px' }}></i>
                Oct 2025 – Oct 2026
              </div>
              <div className="work-exp-title">
                <i className="fa-solid fa-user-tie" style={{ marginRight: '8px' }}></i>
                Head of HR Committee
              </div>
              <div className="work-exp-company">
                <i className="fa-solid fa-building" style={{ marginRight: '6px' }}></i>
                Food and Agriculture Model, Faculty of Agriculture, Tanta University
              </div>
              <ul className="work-exp-list">
                <li>Led HR-related student activities and supported team coordination.</li>
                <li>Improved communication and organization within the committee.</li>
                <li>Assisted in planning and managing student engagement activities.</li>
              </ul>
            </div>

            <div className="work-exp-item">
              <div className="work-exp-year">
                <i className="fa-solid fa-calendar-days" style={{ marginRight: '6px' }}></i>
                Oct 2024 – Oct 2025
              </div>
              <div className="work-exp-title">
                <i className="fa-solid fa-users" style={{ marginRight: '8px' }}></i>
                Member of HR Committee
              </div>
              <div className="work-exp-company">
                <i className="fa-solid fa-building" style={{ marginRight: '6px' }}></i>
                Food and Agriculture Model, Faculty of Agriculture, Tanta University
              </div>
              <ul className="work-exp-list">
                <li>Supported HR committee operations and teamwork activities.</li>
                <li>Assisted in organizing student events and internal follow-up tasks.</li>
                <li>Participated in communication and coordination activities.</li>
              </ul>
            </div>

            <div className="work-exp-item">
              <div className="work-exp-year">
                <i className="fa-solid fa-calendar-days" style={{ marginRight: '6px' }}></i>
                Volunteering
              </div>
              <div className="work-exp-title">
                <i className="fa-solid fa-handshake-angle" style={{ marginRight: '8px' }}></i>
                Volunteer
              </div>
              <div className="work-exp-company">
                <i className="fa-solid fa-building" style={{ marginRight: '6px' }}></i>
                UCCD Career Center
              </div>
              <ul className="work-exp-list">
                <li>Participated in career development and student support activities.</li>
                <li>Assisted in organizing student-focused initiatives and events.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WorkExperience
