interface SectionHeadingProps {
  id?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
}

export default function SectionHeading({ id, title, description, action }: SectionHeadingProps) {
  return (
    <div className="mb-6 flex flex-col gap-3 min-[521px]:flex-row min-[521px]:items-start min-[521px]:justify-between min-[521px]:gap-8 min-[521px]:mb-[38px]">
      <h2 className="m-0 font-[family-name:var(--font-cormorant)] text-[30px] font-normal leading-[0.98] min-[521px]:text-[33px] min-[761px]:text-[39px]" id={id}>{title}</h2>
      {(description || action) && (
        <div className="grid justify-items-start gap-2 min-[521px]:gap-3">
          {description && <p className="m-0 max-w-[280px] text-[11px] leading-[1.6] text-[#cbc6bf] min-[521px]:max-w-[220px] min-[521px]:text-[11px] min-[761px]:max-w-[310px] min-[761px]:text-xs">{description}</p>}
          {action}
        </div>
      )}
    </div>
  );
}
