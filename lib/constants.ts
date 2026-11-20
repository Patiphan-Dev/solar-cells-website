import type { BusinessHours } from "@/types/business";

/** Single source of truth for every contact detail shown on the site. */
export const BUSINESS = {
  name: "บริษัท กรีนเรย์ โซล่าร์ เอ็นจิเนียริ่ง จำกัด",
  shortName: "กรีนเรย์ โซล่าร์",
  tagline: "รับติดตั้งโซล่าเซลล์ครบวงจร และจำหน่ายอุปกรณ์โซล่าเซลล์คุณภาพ",
  foundedYear: 2561,
  phone: "086-472-3918",
  phoneHref: "tel:0864723918",
  lineId: "@greenraysolar",
  lineHref: "https://line.me/R/ti/p/@greenraysolar",
  email: "patiphan.dev@gmail.com",
  address: "88/27 ซอยบางนา-ตราด 34 แขวงบางนาใต้ เขตบางนา กรุงเทพมหานคร 10260",
  serviceAreas: ["กรุงเทพมหานคร", "สมุทรปราการ", "นนทบุรี", "ปทุมธานี", "ฉะเชิงเทรา", "ชลบุรี"],
  serviceAreaNote: "งานโรงงานตั้งแต่ 30 kW รับทั่วภาคกลางและภาคตะวันออก",
} as const;

export const COMPANY_STATS = [
  { value: "420+", label: "ระบบที่ติดตั้งแล้ว" },
  { value: "6.8 MW", label: "กำลังผลิตรวม" },
  { value: "5 ปี", label: "รับประกันงานติดตั้ง" },
];

export const BUSINESS_HOURS: BusinessHours[] = [
  { label: "สำนักงานและโชว์รูม", value: "จันทร์–เสาร์ 08:30–17:30 น." },
  { label: "โทร / LINE", value: "ทุกวัน 08:00–20:00 น." },
  { label: "วันหยุด", value: "อาทิตย์และนักขัตฤกษ์ (นัดสำรวจหน้างานล่วงหน้าได้)" },
];

export const CREDIT = {
  label: "พัฒนาเว็บไซต์โดย",
  name: "Patiphan Dev",
  href: "https://github.com/Patiphan-Dev",
} as const;

export const DEMO_NOTICE = "เว็บไซต์ตัวอย่างผลงาน — ข้อมูลธุรกิจเป็นข้อมูลสมมติ";

/** Equipment standards we commit to — generic, not tied to any manufacturer. */
export const EQUIPMENT_STANDARDS = [
  "แผงจากผู้ผลิตกลุ่ม Tier-1",
  "แผงผ่าน IEC 61215 / IEC 61730",
  "อินเวอร์เตอร์ในบัญชีที่ผ่านการทดสอบของ กฟน./กฟภ.",
  "แบตเตอรี่ LiFePO4 มาตรฐาน IEC 62619",
  "ตู้ป้องกัน DC/AC ตามมาตรฐาน วสท.",
];

export const NAV_LINKS = [
  { href: "/", label: "หน้าแรก" },
  { href: "/services", label: "บริการรับติดตั้ง" },
  { href: "/shop", label: "ร้านค้า/อุปกรณ์" },
  { href: "/portfolio", label: "ผลงานของเรา" },
  { href: "/blog", label: "บทความ" },
  { href: "/about", label: "เกี่ยวกับเรา" },
  { href: "/contact", label: "ติดต่อเรา" },
] as const;
