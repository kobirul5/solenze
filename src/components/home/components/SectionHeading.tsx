interface SectionHeadingProps {
  id?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
}

export default function SectionHeading({ id, title, description, action }: SectionHeadingProps) {
  return (
    <div className="watch-section__heading">
      <h2 className="watch-serif" id={id}>{title}</h2>
      {(description || action) && (
        <div className="watch-featured__intro">
          {description && <p>{description}</p>}
          {action}
        </div>
      )}
    </div>
  );
}