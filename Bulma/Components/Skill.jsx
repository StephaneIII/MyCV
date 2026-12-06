function Skill({ title, description, level }) {
  return (
    <div className="card skill-card">
      <div className="card-content">
        <p><strong>{title}:</strong> {description} <span className="skill-level">[{level}]</span></p>
      </div>
    </div>
  );
}

export default Skill;
