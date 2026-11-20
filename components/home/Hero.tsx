import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import MediaFrame from "@/components/ui/MediaFrame";
import HeroIllustration from "./HeroIllustration";
import { BUSINESS, COMPANY_STATS } from "@/lib/constants";
import { MEDIA_IDS } from "@/lib/media-ids";
import { resolveMediaSrc } from "@/lib/media";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--color-amber-500), transparent 70%)" }}
        aria-hidden="true"
      />

      <Container className="relative grid gap-10 py-20 lg:grid-cols-2 lg:items-center lg:py-28">
        <div>
          <p className="font-heading text-sm font-semibold uppercase tracking-wide text-amber-500">
            รับติดตั้ง + จำหน่ายอุปกรณ์โซล่าเซลล์
          </p>
          <h1 className="mt-4 text-4xl font-heading font-bold leading-tight sm:text-5xl">
            ลดค่าไฟบ้านได้ 40–60% ด้วยโซล่าเซลล์ที่ออกแบบจากบิลจริง
          </h1>
          <p className="mt-6 max-w-lg text-slate-300">
            {BUSINESS.tagline} วิศวกรไฟฟ้าออกแบบและควบคุมงาน ยื่นเอกสาร กกพ. และการไฟฟ้าให้ครบ
            แพ็กเกจบ้านเริ่มต้น 98,000 บาท
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/contact" variant="primary">ประเมินราคาฟรี</Button>
            <Button href="/portfolio" variant="ghost" className="!border-white/30 !text-white hover:!bg-white/10">
              ดูผลงานติดตั้ง
            </Button>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4">
            {COMPANY_STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="text-xs text-slate-400">{stat.label}</dt>
                <dd className="mt-1 font-heading text-2xl font-bold text-amber-500">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <MediaFrame
          src={resolveMediaSrc(MEDIA_IDS.hero)}
          alt="หลังคาบ้านติดตั้งแผงโซล่าเซลล์"
          className="aspect-[4/3] w-full rounded-2xl border border-white/10"
          sizes="(min-width: 1024px) 50vw, 100vw"
          priority
          fallback={<HeroIllustration />}
        />
      </Container>
    </section>
  );
}
