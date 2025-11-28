function Skills({ data }) {
  const getLevelColor = (level) => {
    const colors = {
      beginner: '#3b82f6',
      intermediate: '#10b981',
      advanced: '#8b5cf6',
      expert: '#f59e0b'
    };
    return colors[level] || colors.beginner;
  };

  const getLevelWidth = (level) => {
    const widths = {
      beginner: '30%',
      intermediate: '60%',
      advanced: '85%',
      expert: '100%'
    };
    return widths[level] || widths.beginner;
  };

  return (
    <div className="card skills-card">
      <h2 className="section-title">
        <span className="title-icon">⚡</span>
        Skills & Technologies
      </h2>
      <div className="skills-container">
        {data.map(skill => (
          <div key={skill.id} className="skill-item">
            <div className="skill-header">
              {skill.icon_url && (
                <img 
                  src={skill.icon_url} 
                  alt={skill.name}
                  className="skill-icon-img"
                  onError={(e) => e.target.style.display = 'none'}
                />
              )}
              <div className="skill-info">
                <div className="skill-name-row">
                  <span className="skill-name">{skill.name}</span>
                  {skill.is_main && (
                    <span className="main-badge">Main Skill</span>
                  )}
                </div>
                <span className="skill-level-text" style={{ color: getLevelColor(skill.level) }}>
                  {skill.level.charAt(0).toUpperCase() + skill.level.slice(1)}
                  {skill.years_of_experience && ` • ${skill.years_of_experience} year${skill.years_of_experience > 1 ? 's' : ''}`}
                </span>
              </div>
            </div>
            <div className="skill-progress-bar">
              <div 
                className="skill-progress-fill" 
                style={{ 
                  width: getLevelWidth(skill.level),
                  backgroundColor: getLevelColor(skill.level)
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;