function Skill({ title, description, level }) {
  return (
    <p><strong>{title}:</strong> {description} <span className="skill-level">[{level}]</span></p>
  );
}

export default Skill;
