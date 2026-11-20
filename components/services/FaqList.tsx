import type { FaqItem } from "@/types/business";

export default function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="mt-10 divide-y divide-slate-200 rounded-xl border border-slate-200">
      {items.map((item) => (
        <details key={item.question} className="group p-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-heading font-semibold text-navy-950">
            <span>{item.question}</span>
            <span aria-hidden="true" className="text-amber-600 transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
