import { Project } from "@/data/projects";

const CASE_STUDY_FIELDS: {
  key: keyof Project["caseStudy"];
  label: string;
}[] = [
  { key: "problem", label: "Problem" },
  { key: "solution", label: "Solution" },
  { key: "architecture", label: "Architecture" },
  { key: "impact", label: "Impact" },
];

interface ProjectCaseStudyGridProps {
  caseStudy: Project["caseStudy"];
  columns?: 2 | 4;
  className?: string;
}

/**
 * Renders structured Problem/Solution/Architecture/Impact case-study blocks
 * in crawlable semantic HTML.
 */
export default function ProjectCaseStudyGrid({
  caseStudy,
  columns = 4,
  className = "",
}: ProjectCaseStudyGridProps) {
  const gridCols =
    columns === 4
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      : "grid-cols-1 sm:grid-cols-2";

  return (
    <dl className={`grid ${gridCols} gap-3 ${className}`}>
      {CASE_STUDY_FIELDS.map(({ key, label }) => (
        <div
          key={key}
          className="rounded-2xl border border-mono-850 bg-black/70 p-4"
        >
          <dt className="text-[10px] font-mono uppercase tracking-wider text-mono-400">
            {label}
          </dt>
          <dd className="mt-1.5 text-xs text-mono-300 font-light leading-relaxed">
            {caseStudy[key]}
          </dd>
        </div>
      ))}
    </dl>
  );
}
