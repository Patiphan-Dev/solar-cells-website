import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const REASONS = [
  { title: "วิศวกรไฟฟ้า (กว.) ควบคุมงาน", description: "ออกแบบระบบ เซ็นรับรองแบบ และตรวจงานก่อนส่งมอบทุกงาน ไม่ใช้ผู้รับเหมาช่วงที่ไม่ผ่านการอบรม" },
  { title: "ยื่นเอกสารให้ครบทุกหน่วยงาน", description: "แจ้งท้องถิ่น แจ้ง กกพ. และขอเชื่อมต่อ กฟน./กฟภ. รวมอยู่ในราคาแพ็กเกจแล้ว" },
  { title: "ใบเสนอราคาแยกรายการชัดเจน", description: "ระบุรุ่น จำนวนแผง สเปกอินเวอร์เตอร์ และค่าแรง เทียบกับเจ้าอื่นได้ง่าย ไม่มีค่าใช้จ่ายแอบแฝง" },
  { title: "ดูแลหลังการขายจริง", description: "รับประกันงานติดตั้งและการรั่วซึม 5 ปี ตรวจเช็กฟรีปีละครั้งใน 2 ปีแรก แจ้งปัญหาได้ทาง LINE" },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading eyebrow="ทำไมต้องเลือกเรา" title="ความมั่นใจที่ลูกค้าไว้วางใจ" align="center" />

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason) => (
            <div key={reason.title} className="rounded-lg border border-slate-200 p-6">
              <h3 className="font-heading font-semibold text-navy-950">{reason.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{reason.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
