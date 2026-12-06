function Skill({ title, description, level }) {
  return (
    <div className="skill-card rounded-md border border-[var(--card-border)] bg-[var(--card-bg)] p-4 text-[var(--ink)]">
      <p className="mb-0"><strong>{title}:</strong> {description} <span className="skill-level">[{level}]</span></p>
    </div>
  );
}

export default Skill;
