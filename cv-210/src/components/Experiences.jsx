function Experiences({ data }) {
  return (
    <div className="card experiences-card">
      <h2 className="section-title">
        <span className="title-icon">💼</span>
        Experiences
      </h2>
      
      {data.length === 0 ? (
        <div className="empty-experience">
          <div className="empty-icon">📋</div>
          <p className="empty-text">Belum ada pengalaman.</p>
          <p className="empty-subtext">Pengalaman akan ditambahkan seiring perjalanan karir.</p>
        </div>
      ) : (
        <div className="experiences-timeline">
          {data.map((exp, index) => (
            <div key={exp.id} className="experience-item">
              <div className="timeline-dot"></div>
              {index !== data.length - 1 && <div className="timeline-line"></div>}
              
              <div className="experience-content">
                <h3 className="experience-title">{exp.title}</h3>
                <p className="experience-org">
                  <span className="org-icon">🏢</span>
                  {exp.organization}
                </p>
                <p className="experience-description">{exp.description}</p>
                
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="tech-tags">
                    {exp.technologies.map((tech, idx) => (
                      <span key={idx} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Experiences;
