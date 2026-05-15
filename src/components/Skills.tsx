type TechnicalSkill =
  | { name: string; desc: string; icon: string }
  | { name: string; desc: string; iconBrands: string }
  | { name: string; desc: string; img: string }

const technicalSkills: TechnicalSkill[] = [
  {
    icon: 'fa-file-lines',
    name: 'Microsoft Office',
    desc: 'Word, Excel, and PowerPoint.',
  },
  {
    iconBrands: 'fa-canadian-maple-leaf',
    name: 'Canva',
    desc: 'Visual design and layouts.',
  },
  {
    iconBrands: 'fa-html5',
    name: 'HTML & CSS',
    desc: 'Basic web design and structure.',
  },
]

const softSkills = [
  {
    icon: 'fa-comments',
    name: 'Communication skills',
    desc: 'Clear interaction with teams and peers.',
  },
  {
    icon: 'fa-users',
    name: 'Teamwork',
    desc: 'Collaboration in committees and events.',
  },
  {
    icon: 'fa-list-check',
    name: 'Organization',
    desc: 'Planning and follow-up on student activities.',
  },
  {
    icon: 'fa-clock',
    name: 'Time management',
    desc: 'Balancing studies and extracurricular roles.',
  },
]

const Skills = () => {
  return (
    <section id="skills">
      <div className="container">
        <div className="section-title">
          <i className="fa-solid fa-seedling" style={{ marginRight: '12px' }}></i>
          Skills
        </div>
        <div className="skills-container">
          <div className="skills-category">
            <h3 className="skills-subtitle">
              <i className="fa-solid fa-laptop" style={{ marginRight: '10px' }}></i>
              Technical skills
            </h3>
            <div className="skills-grid">
              {technicalSkills.map((skill) => (
                <div className="skill-tag" key={skill.name}>
                  {'img' in skill ? (
                    <img
                      src={skill.img}
                      alt={skill.name}
                      width={40}
                      style={{ margin: '0 auto 10px', display: 'block' }}
                    />
                  ) : 'iconBrands' in skill ? (
                    <i className={`fa-brands ${skill.iconBrands} skill-icon-fa`} />
                  ) : (
                    <i className={`fa-solid ${skill.icon} skill-icon-fa`} />
                  )}
                  <div className="skill-name">{skill.name}</div>
                  <p className="skill-desc">{skill.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="skills-category">
            <h3 className="skills-subtitle">
              <i className="fa-solid fa-people-group" style={{ marginRight: '10px' }}></i>
              Soft skills
            </h3>
            <div className="skills-grid">
              {softSkills.map((skill) => (
                <div className="skill-tag" key={skill.name}>
                  <i className={`fa-solid ${skill.icon} skill-icon-fa`} />
                  <div className="skill-name">{skill.name}</div>
                  <p className="skill-desc">{skill.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
