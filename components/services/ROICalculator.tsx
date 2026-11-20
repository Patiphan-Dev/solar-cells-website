"use client";

import { useState } from "react";
import type { CustomerSegment } from "@/types/business";
import { estimateRoi, SEGMENT_PROFILES, type RoiEstimate } from "@/lib/roi";
import { formatBaht } from "@/lib/format";
import Button from "@/components/ui/Button";
import { BUSINESS } from "@/lib/constants";

const SEGMENTS = Object.keys(SEGMENT_PROFILES) as CustomerSegment[];
const INPUT_CLASS =
  "mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-navy-950 focus:border-amber-500 focus:outline-none";

export default function ROICalculator() {
  const [monthlyBill, setMonthlyBill] = useState("4000");
  const [segment, setSegment] = useState<CustomerSegment>("home");
  const [result, setResult] = useState<RoiEstimate | null>(null);

  function handleCalculate(event: React.FormEvent) {
    event.preventDefault();
    const bill = Number(monthlyBill);
    if (!Number.isFinite(bill) || bill <= 0) return;
    setResult(estimateRoi(bill, segment));
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
      <h3 className="font-heading text-xl font-bold text-navy-950">คำนวณความคุ้มค่าเบื้องต้น</h3>
      <p className="mt-1 text-sm text-slate-600">กรอกค่าไฟเฉลี่ยต่อเดือนและประเภทการใช้ไฟ เพื่อประเมินขนาดระบบและระยะคืนทุน</p>

      <form onSubmit={handleCalculate} className="mt-5 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
        <label className="block">
          <span className="text-sm font-medium text-navy-900">ค่าไฟเฉลี่ยต่อเดือน (บาท)</span>
          <input type="number" min={500} step={100} value={monthlyBill} onChange={(event) => setMonthlyBill(event.target.value)} className={INPUT_CLASS} />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-navy-900">ประเภทการใช้ไฟ</span>
          <select value={segment} onChange={(event) => setSegment(event.target.value as CustomerSegment)} className={INPUT_CLASS}>
            {SEGMENTS.map((item) => (
              <option key={item} value={item}>{SEGMENT_PROFILES[item].label}</option>
            ))}
          </select>
        </label>
        <button type="submit" className="self-end rounded-md bg-navy-900 px-6 py-2.5 font-heading font-semibold text-white hover:bg-navy-800">
          คำนวณ
        </button>
      </form>

      {result && (
        <div className="mt-6 grid gap-4 rounded-lg bg-slate-50 p-5 sm:grid-cols-2 lg:grid-cols-4">
          <ResultItem label="ขนาดระบบแนะนำ" value={`${result.recommendedKw} kW`} />
          <ResultItem label="งบประมาณโดยประมาณ" value={formatBaht(result.estimatedInstallCost)} />
          <ResultItem label="ประหยัดได้ต่อเดือน" value={`~${formatBaht(result.estimatedMonthlySavings)}`} />
          <ResultItem label="ระยะคืนทุน" value={`~${result.paybackYears} ปี`} />
          <p className="text-xs text-slate-500 sm:col-span-2 lg:col-span-4">
            คำนวณจากค่าไฟเฉลี่ย 4.20 บาท/หน่วย แผงผลิตไฟ ~4 หน่วย/kW/วัน และบ้านพักอาศัยขายไฟส่วนเกินได้ 2.20 บาท/หน่วย
            ตัวเลขจริงขึ้นกับทิศหลังคา เงาบัง และพฤติกรรมการใช้ไฟ วิศวกรจะประเมินให้แม่นยำจากบิลค่าไฟจริง
          </p>
          <div className="sm:col-span-2 lg:col-span-4">
            <Button href={BUSINESS.lineHref} external variant="primary">ส่งบิลค่าไฟให้วิศวกรประเมิน</Button>
          </div>
        </div>
      )}
    </div>
  );
}

function ResultItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-1 font-heading text-lg font-bold text-navy-950">{value}</p>
    </div>
  );
}
