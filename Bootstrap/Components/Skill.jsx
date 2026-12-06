function Skill({ title, description, level }) {
  return (
    <div className="card skill-card">
      <div className="card-body">
        <p className="mb-0"><strong>{title}:</strong> {description} <span className="skill-level">[{level}]</span></p>
      </div>
    </div>
  );
}

export default Skill;
