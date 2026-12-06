function Skill({ title, description, level }) {
  return (
    <p className="mb-0"><strong>{title}:</strong> {description} <span className="skill-level">[{level}]</span></p>
  );
}

export default Skill;
