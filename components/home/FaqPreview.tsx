import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import FaqList from "@/components/services/FaqList";
import { FAQ_ITEMS } from "@/lib/content/faq";

const PREVIEW_COUNT = 4;

export default function FaqPreview() {
  return (
    <section className="py-20">
      <Container className="max-w-3xl">
        <SectionHeading eyebrow="คำถามที่พบบ่อย" title="ก่อนตัดสินใจติดโซล่าเซลล์" align="center" />
        <FaqList items={FAQ_ITEMS.slice(0, PREVIEW_COUNT)} />
        <div className="mt-8 text-center">
          <Button href="/services#faq" variant="ghost">ดูคำถามทั้งหมด</Button>
        </div>
      </Container>
    </section>
  );
}
