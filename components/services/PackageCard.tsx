import type { ServicePackage } from "@/types/business";
import Button from "@/components/ui/Button";
import { BUSINESS } from "@/lib/constants";
import { estimateMonthlySavings } from "@/lib/roi";
import { formatBaht } from "@/lib/format";

const SAVINGS_ROUNDING = 50;

function roundedSavings(pkg: ServicePackage): number {
  const raw = estimateMonthlySavings(pkg.kw, pkg.segment, pkg.systemType);
  return Math.round(raw / SAVINGS_ROUNDING) * SAVINGS_ROUNDING;
}

export default function PackageCard({ pkg, highlighted = false }: { pkg: ServicePackage; highlighted?: boolean }) {
  const savings = roundedSavings(pkg);
  const paybackYears = Math.round((pkg.priceFrom / (savings * 12)) * 10) / 10;

  return (
    <div
      className={`relative flex flex-col rounded-xl border p-6 ${
        highlighted ? "border-amber-500 shadow-lg shadow-amber-500/10" : "border-slate-200"
      }`}
    >
      {highlighted && (
        <span className="absolute -top-3 left-6 rounded-full bg-amber-500 px-3 py-0.5 text-xs font-semibold text-navy-950">
          ยอดนิยม
        </span>
      )}
      <h3 className="font-heading text-xl font-bold text-navy-950">{pkg.name}</h3>
      <p className="mt-1 text-sm text-slate-500">{pkg.suitableFor}</p>
      <p className="mt-1 text-xs text-slate-400">เหมาะกับค่าไฟ {pkg.monthlyBillRange}</p>

      <p className="mt-5 font-heading text-2xl font-bold text-navy-950">
        <span className="text-sm font-medium text-slate-500">เริ่มต้น </span>
        {formatBaht(pkg.priceFrom)}
      </p>
      <p className="mt-1 text-sm text-amber-700">
        ประหยัดราว {formatBaht(savings)}/เดือน · คืนทุน ~{paybackYears} ปี
      </p>

      <ul className="mt-5 flex-1 space-y-2 text-sm text-slate-600">
        <li>แผง: {pkg.panelSpec}</li>
        <li>อินเวอร์เตอร์: {pkg.inverterSpec}</li>
        <li>รับประกัน: {pkg.warranty}</li>
        {pkg.highlights.map((highlight) => (
          <li key={highlight}>• {highlight}</li>
        ))}
      </ul>

      <Button href={BUSINESS.lineHref} external variant={highlighted ? "primary" : "secondary"} className="mt-6">
        สอบถามแพ็กเกจนี้
      </Button>
    </div>
  );
}
