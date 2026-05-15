const languages = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'B1 (Good command)' },
]

const Languages = () => {
  return (
    <section id="languages">
      <div className="container">
        <div className="section-title">
          <i className="fa-solid fa-language" style={{ marginRight: '12px' }}></i>
          Languages
        </div>
        <div className="languages-grid">
          {languages.map((lang) => (
            <div className="lang-card" key={lang.name}>
              <h3 className="lang-name">{lang.name}</h3>
              <p className="lang-level">{lang.level}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Languages
