import type { ServicePackage, ProcessStep } from "@/types/business";

const PANEL_N_TYPE = "แผงโมโน N-type TOPCon 580–620W Tier-1";
const WARRANTY_STANDARD = "แผง 12 ปี (ผลผลิต 30 ปี) · อินเวอร์เตอร์ 10 ปี · งานติดตั้ง 5 ปี";

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "3kw-on-grid",
    name: "On-Grid 3 kW",
    kw: 3,
    systemType: "on-grid",
    segment: "home",
    suitableFor: "ทาวน์โฮม / บ้านเดี่ยวขนาดเล็ก มีคนอยู่บ้านช่วงกลางวัน",
    monthlyBillRange: "2,000–3,500 บาท/เดือน",
    priceFrom: 98_000,
    panelSpec: `${PANEL_N_TYPE} จำนวน 5–6 แผง`,
    inverterSpec: "On-Grid 3 kW 1 เฟส พร้อม WiFi Monitoring",
    warranty: WARRANTY_STANDARD,
    highlights: ["ยื่นเอกสาร กกพ./การไฟฟ้า ให้ครบ", "ติดตั้งเสร็จใน 1 วัน", "ใช้พื้นที่หลังคาราว 15 ตร.ม."],
  },
  {
    id: "5kw-on-grid",
    name: "On-Grid 5 kW",
    kw: 5,
    systemType: "on-grid",
    segment: "home",
    suitableFor: "บ้านเดี่ยว 2 ชั้น เปิดแอร์กลางวัน 2–3 เครื่อง",
    monthlyBillRange: "3,500–6,000 บาท/เดือน",
    priceFrom: 139_000,
    panelSpec: `${PANEL_N_TYPE} จำนวน 8–9 แผง`,
    inverterSpec: "On-Grid 5 kW 1 เฟส พร้อม WiFi Monitoring",
    warranty: WARRANTY_STANDARD,
    highlights: ["ขนาดที่ลูกค้าบ้านเลือกมากที่สุด", "เข้าร่วมโครงการขายไฟส่วนเกินได้", "ล้างแผงฟรี 1 ครั้งในปีแรก"],
  },
  {
    id: "5kw-hybrid",
    name: "Hybrid 5 kW + แบต 10 kWh",
    kw: 5,
    systemType: "hybrid",
    segment: "home",
    suitableFor: "บ้านที่ใช้ไฟกลางคืนมาก หรือพื้นที่ไฟตก/ไฟดับบ่อย",
    monthlyBillRange: "4,000–7,000 บาท/เดือน",
    priceFrom: 269_000,
    panelSpec: `${PANEL_N_TYPE} จำนวน 9 แผง`,
    inverterSpec: "Hybrid 5–6 kW 1 เฟส + แบตเตอรี่ LiFePO4 10 kWh",
    warranty: "แผง 12 ปี · อินเวอร์เตอร์และแบตเตอรี่ 10 ปี · งานติดตั้ง 5 ปี",
    highlights: ["สำรองไฟเมื่อไฟดับ (เลือกวงจรสำคัญได้)", "เก็บไฟกลางวันไว้ใช้ตอนค่ำ", "เพิ่มแบตเตอรี่ภายหลังได้"],
  },
  {
    id: "10kw-on-grid",
    name: "On-Grid 10 kW 3 เฟส",
    kw: 10,
    systemType: "on-grid",
    segment: "home",
    suitableFor: "บ้านหลังใหญ่ / ร้านค้า / สำนักงานขนาดเล็ก (มิเตอร์ 3 เฟส)",
    monthlyBillRange: "7,000–12,000 บาท/เดือน",
    priceFrom: 249_000,
    panelSpec: `${PANEL_N_TYPE} จำนวน 16–17 แผง`,
    inverterSpec: "On-Grid 10 kW 3 เฟส พร้อม Monitoring และ Zero Export",
    warranty: WARRANTY_STANDARD,
    highlights: ["วิศวกรไฟฟ้า (กว.) เซ็นรับรองแบบ", "ตรวจความแข็งแรงโครงหลังคาก่อนติดตั้ง", "ติดตั้ง 2 วันทำการ"],
  },
];

export const COMMERCIAL_PRICE_NOTE =
  "งานโรงงานและอาคารพาณิชย์ 30 kW ขึ้นไป ประเมินราคาเฉพาะงาน โดยทั่วไปอยู่ที่ 18,500–23,000 บาท/kW ขึ้นกับชนิดหลังคาและระยะเดินสาย";

export const PACKAGE_PRICE_NOTE =
  "ราคาเริ่มต้นรวม VAT ค่าแรงติดตั้ง และค่าดำเนินเอกสาร สำหรับพื้นที่กรุงเทพฯ และปริมณฑล หลังคาเมทัลชีทหรือกระเบื้องลอนคู่ ราคาจริงขึ้นกับผลสำรวจหน้างาน";

export const PROCESS_STEPS: ProcessStep[] = [
  { step: 1, title: "ส่งบิลค่าไฟ & ปรึกษา", duration: "ภายในวันเดียว", description: "ส่งรูปบิลค่าไฟ 3–6 เดือนล่าสุดทาง LINE วิศวกรประเมินขนาดระบบและงบเบื้องต้นให้ฟรี" },
  { step: 2, title: "สำรวจหน้างาน & ใบเสนอราคา", duration: "1–3 วันทำการ", description: "ลงพื้นที่วัดหลังคา ทิศแดด เงาบัง ตู้ไฟ และมิเตอร์ แล้วส่งแบบระบบพร้อมใบเสนอราคาแยกรายการ" },
  { step: 3, title: "ยื่นเอกสารขออนุญาต", duration: "ประมาณ 2–6 สัปดาห์", description: "ยื่นแจ้งท้องถิ่น แจ้ง กกพ. (ยกเว้นใบอนุญาตผลิตไฟ) และขอเชื่อมต่อกับ กฟน./กฟภ. ให้ทั้งหมด" },
  { step: 4, title: "ติดตั้งและทดสอบระบบ", duration: "บ้าน 1–2 วัน", description: "ติดตั้งราง แผง อินเวอร์เตอร์ ตู้ป้องกัน ทดสอบค่าทางไฟฟ้า และตั้งค่าแอปดูผลผลิตให้" },
  { step: 5, title: "การไฟฟ้าตรวจ & ดูแลหลังการขาย", duration: "ตลอดอายุสัญญา", description: "นัดการไฟฟ้าตรวจระบบและเปลี่ยนมิเตอร์ (กรณีขายไฟ) จากนั้นแจ้งเตือนล้างแผงและตรวจเช็กประจำปี" },
];
