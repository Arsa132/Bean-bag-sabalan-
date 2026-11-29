export default function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = 'left',
  id,
}) {
  const centered = align === 'center';

  return (
    <div
      className={
        centered
          ? 'flex flex-col items-center text-center'
          : 'flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between'
      }
    >
      <div className={centered ? 'max-w-2xl' : 'max-w-xl'}>
        {eyebrow ? (
          <p className="text-[10px] font-semibold text-brand sm:text-[11px]">{eyebrow}</p>
        ) : null}
        <h2
          id={id}
          className="gradient-text mt-2 font-serif text-2xl uppercase leading-tight tracking-[0.12em] sm:text-3xl lg:text-[2rem]"
        >
          {title}
        </h2>
        {description ? (
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
