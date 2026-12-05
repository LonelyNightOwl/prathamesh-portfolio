interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  aside?: string;
}

export default function SectionHeading({
  index,
  label,
  title,
  aside,
}: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow"><span>{index}</span> / {label}</p>
        <h2>{title}</h2>
      </div>
      {aside && <p className="section-aside">{aside}</p>}
    </div>
  );
}
