const trainingTopics = [
  'HACCP',
  'GMP',
  'ISO 9001',
  'Food Safety',
  'Quality Control',
  'Quality Assurance',
]

const Training = () => {
  return (
    <section id="training">
      <div className="container">
        <div className="section-title">
          <i className="fa-solid fa-certificate" style={{ marginRight: '12px' }}></i>
          Relevant Training
        </div>
        <div className="training-grid">
          {trainingTopics.map((topic) => (
            <div className="training-pill" key={topic}>
              <i className="fa-solid fa-leaf" style={{ marginRight: '10px', color: 'var(--color-primary)' }}></i>
              {topic}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Training
