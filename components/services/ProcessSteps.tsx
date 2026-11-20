import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { PROCESS_STEPS } from "@/lib/content/packages";

export default function ProcessSteps() {
  return (
    <section className="bg-slate-50 py-20">
      <Container>
        <SectionHeading eyebrow="ขั้นตอนการให้บริการ" title="จากส่งบิลค่าไฟถึงเปิดใช้งานจริง" align="center" />

        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((item) => (
            <li key={item.step} className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-navy-950 font-heading text-lg font-bold text-amber-500">
                {item.step}
              </div>
              <h3 className="mt-4 font-heading font-semibold text-navy-950">{item.title}</h3>
              <p className="mt-1 text-xs font-medium text-amber-700">{item.duration}</p>
              <p className="mt-2 text-sm text-slate-600">{item.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
