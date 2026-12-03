export function SectionTitle({ index, eyebrow, title }) {
  return (
    <div className="section-title">
      <span className="section-index">
        {index} / {eyebrow}
      </span>
      <h2>{title}</h2>
    </div>
  );
}
