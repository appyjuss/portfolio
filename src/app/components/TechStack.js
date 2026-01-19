'use client';

export default function TechStack({ technologies }) {
  return (
    <div className="flex flex-wrap gap-2">
      {technologies.map((tech, index) => (
        <span
          key={index}
          className="text-primaryText border border-primaryText opacity-25 text-xs font-medium py-1 px-2 rounded-full"
        >
          {tech}
        </span>
      ))}
    </div>
  );
}
