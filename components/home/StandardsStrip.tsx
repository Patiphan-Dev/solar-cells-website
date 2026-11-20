import Container from "@/components/ui/Container";
import { EQUIPMENT_STANDARDS } from "@/lib/constants";

export default function StandardsStrip() {
  return (
    <section className="border-y border-slate-200 bg-slate-50 py-10">
      <Container>
        <p className="text-center text-sm font-medium text-slate-500">มาตรฐานอุปกรณ์ที่เราเลือกใช้ทุกงาน</p>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {EQUIPMENT_STANDARDS.map((item) => (
            <li key={item} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-navy-900">
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
