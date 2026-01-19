'use client';

export default function SectionWrapper({
  id,
  title,
  children,
  className = '',
  minHeightFull = false,
}) {
  return (
    <section
      id={id}
      className={`py-6 ${minHeightFull ? 'min-h-screen' : ''} flex flex-col justify-center space-y-6 snap-start ${className}`}
    >
      {title && <h2 className="text-lg font-semibold">{title}</h2>}
      <div>{children}</div>
    </section>
  );
}
