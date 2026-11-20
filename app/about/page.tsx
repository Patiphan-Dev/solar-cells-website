import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import MediaFrame from "@/components/ui/MediaFrame";
import { BUSINESS, COMPANY_STATS, EQUIPMENT_STANDARDS } from "@/lib/constants";
import { MEDIA_IDS } from "@/lib/media-ids";
import { resolveMediaSrc } from "@/lib/media";

export const metadata: Metadata = {
  title: "เกี่ยวกับเรา",
  description: "ประวัติความเป็นมาและความเชี่ยวชาญของทีมงานกรีนเรย์ โซล่าร์",
};

const TEAM_FACTS = [
  "วิศวกรไฟฟ้าที่มีใบอนุญาตประกอบวิชาชีพวิศวกรรมควบคุม (กว.) 3 คน และวิศวกรโยธา 1 คน",
  "ทีมช่างติดตั้งประจำ 4 ทีม ผ่านการอบรมการทำงานบนที่สูงและความปลอดภัยงานไฟฟ้า",
  "คลังอุปกรณ์และโชว์รูมที่บางนา มีแผงและอินเวอร์เตอร์สำรองสำหรับงานเคลมเร่งด่วน",
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy-950 py-16 text-white">
        <Container>
          <p className="font-heading text-sm font-semibold uppercase tracking-wide text-amber-500">เกี่ยวกับเรา</p>
          <h1 className="mt-2 text-3xl font-heading font-bold sm:text-5xl">{BUSINESS.name}</h1>
        </Container>
      </section>

      <section className="py-16">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="space-y-6 text-slate-700">
            <p>
              {BUSINESS.shortName} ก่อตั้งเมื่อปี {BUSINESS.foundedYear} โดยกลุ่มวิศวกรไฟฟ้าที่เคยทำงานติดตั้งระบบโซลาร์ให้โรงงานในภาคตะวันออก
              ปัจจุบันติดตั้งระบบไปแล้วกว่า 420 ระบบ ทั้งบ้านพักอาศัย ร้านค้า อาคารสำนักงาน และโรงงาน
            </p>
            <p>
              เราเชื่อว่าระบบที่ดีต้องเริ่มจากบิลค่าไฟจริงและหลังคาจริง จึงไม่ขายแพ็กเกจเกินความจำเป็น
              ทุกงานมีแบบระบบ ใบเสนอราคาแยกรายการ และวิศวกรตรวจรับก่อนส่งมอบ ตั้งแต่ยื่นเอกสารการไฟฟ้าไปจนถึงบริการหลังการขาย
            </p>
            <ul className="space-y-2 text-sm">
              {TEAM_FACTS.map((fact) => (
                <li key={fact}>• {fact}</li>
              ))}
            </ul>
            <dl className="grid grid-cols-3 gap-4 rounded-xl bg-slate-50 p-5">
              {COMPANY_STATS.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-xs text-slate-500">{stat.label}</dt>
                  <dd className="mt-1 font-heading text-xl font-bold text-navy-950">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <MediaFrame
            src={resolveMediaSrc(MEDIA_IDS.aboutTeam)}
            alt="ทีมช่างกรีนเรย์ โซล่าร์ ติดตั้งแผงบนหลังคา"
            className="aspect-[4/3] rounded-2xl"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <h2 className="font-heading text-xl font-bold text-navy-950">มาตรฐานอุปกรณ์ที่เราใช้และจำหน่าย</h2>
          <ul className="mt-3 flex flex-wrap gap-3">
            {EQUIPMENT_STANDARDS.map((item) => (
              <li key={item} className="rounded-full bg-slate-100 px-4 py-1.5 text-sm text-navy-900">{item}</li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
