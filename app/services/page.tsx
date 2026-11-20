import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import PackageCard from "@/components/services/PackageCard";
import ProcessSteps from "@/components/services/ProcessSteps";
import ROICalculator from "@/components/services/ROICalculator";
import FaqList from "@/components/services/FaqList";
import { SERVICE_PACKAGES, PACKAGE_PRICE_NOTE, COMMERCIAL_PRICE_NOTE } from "@/lib/content/packages";
import { FAQ_ITEMS } from "@/lib/content/faq";

const HIGHLIGHTED_PACKAGE_ID = "5kw-on-grid";

export const metadata: Metadata = {
  title: "บริการรับติดตั้งโซล่าเซลล์ | แพ็กเกจและราคา",
  description: "แพ็กเกจติดตั้งโซล่าเซลล์สำหรับบ้าน โรงงาน และออฟฟิศ พร้อมขั้นตอนการให้บริการและเครื่องมือคำนวณความคุ้มค่า",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-navy-950 py-16 text-white">
        <Container>
          <p className="font-heading text-sm font-semibold uppercase tracking-wide text-amber-500">บริการรับติดตั้ง</p>
          <h1 className="mt-2 text-4xl font-heading font-bold sm:text-5xl">แพ็กเกจติดตั้งโซล่าเซลล์ครบวงจร</h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            รองรับทั้งระบบ On-Grid, Off-Grid และ Hybrid เลือกขนาดที่เหมาะกับบ้าน โรงงาน หรือออฟฟิศของคุณ
          </p>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="แพ็กเกจติดตั้ง" title="เลือกขนาดระบบที่เหมาะกับคุณ" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_PACKAGES.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} highlighted={pkg.id === HIGHLIGHTED_PACKAGE_ID} />
            ))}
          </div>
          <p className="mt-6 text-xs text-slate-500">{PACKAGE_PRICE_NOTE}</p>
          <p className="mt-2 text-sm font-medium text-navy-900">{COMMERCIAL_PRICE_NOTE}</p>
        </Container>
      </section>

      <ProcessSteps />

      <section className="py-20">
        <Container className="max-w-3xl">
          <ROICalculator />
        </Container>
      </section>

      <section id="faq" className="scroll-mt-20 bg-slate-50 py-20">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="คำถามที่พบบ่อย" title="ข้อสงสัยก่อนติดตั้ง" align="center" />
          <FaqList items={FAQ_ITEMS} />
        </Container>
      </section>
    </>
  );
}
