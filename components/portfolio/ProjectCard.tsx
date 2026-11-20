import type { PortfolioProject, ProjectType, SystemType } from "@/types/business";
import MediaFrame from "@/components/ui/MediaFrame";
import { resolveMediaSrc } from "@/lib/media";

const TYPE_LABELS: Record<ProjectType, string> = {
  residential: "บ้านพักอาศัย",
  factory: "โรงงานอุตสาหกรรม",
  office: "ออฟฟิศ/อาคารพาณิชย์",
  agriculture: "ฟาร์ม/การเกษตร",
};

export const SYSTEM_TYPE_LABELS: Record<SystemType, string> = {
  "on-grid": "On-Grid",
  "off-grid": "Off-Grid",
  hybrid: "Hybrid",
};

export default function ProjectCard({ project }: { project: PortfolioProject }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-slate-200">
      <MediaFrame src={resolveMediaSrc(project.imageId)} alt={project.title} className="aspect-[16/10]" />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-heading font-semibold uppercase tracking-wide text-amber-600">{TYPE_LABELS[project.type]}</span>
          <span className="text-slate-400">{project.completedAt}</span>
        </div>
        <h3 className="mt-1 font-heading font-semibold text-navy-950">{project.title}</h3>
        <p className="mt-1 text-sm text-slate-500">{project.location}</p>
        <p className="mt-3 flex-1 text-sm text-slate-600">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          <span className="rounded bg-slate-100 px-2 py-1 text-navy-900">{project.systemKw} kW</span>
          <span className="rounded bg-slate-100 px-2 py-1 text-navy-900">ระบบ {SYSTEM_TYPE_LABELS[project.systemType]}</span>
          <span className="rounded bg-amber-500/10 px-2 py-1 font-medium text-amber-700">{project.savingsPerMonth}</span>
        </div>
      </div>
    </article>
  );
}
