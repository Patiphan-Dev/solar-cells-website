import type { Product, ProductCategory } from "@/types/business";
import { MEDIA_IDS } from "@/lib/media-ids";

export const PRODUCT_CATEGORY_LABELS: Record<ProductCategory, string> = {
  panel: "แผงโซล่าเซลล์",
  inverter: "อินเวอร์เตอร์",
  battery: "แบตเตอรี่",
  mounting: "อุปกรณ์จับยึด & ตู้ป้องกัน",
  kit: "ชุดโซล่าเซลล์สำเร็จรูป",
};

export const PRODUCT_CATEGORY_IMAGE_IDS: Record<ProductCategory, string> = {
  panel: MEDIA_IDS.productPanel,
  inverter: MEDIA_IDS.productInverter,
  battery: MEDIA_IDS.productBattery,
  mounting: MEDIA_IDS.productMounting,
  kit: MEDIA_IDS.productKit,
};

export const SHOP_PRICE_NOTE = "ราคาอุปกรณ์รวม VAT ไม่รวมค่าติดตั้งและค่าจัดส่ง · ผู้รับเหมาสั่ง 1 พาเลทขึ้นไปขอราคาส่งได้ทาง LINE";

export const PRODUCTS: Product[] = [
  { id: "panel-perc-550", category: "panel", name: "แผงโมโน PERC 550W Half-cell", spec: "ประสิทธิภาพ 21.3% · 2278×1134 มม. · 27.5 กก.", warranty: "สินค้า 12 ปี / ผลผลิต 25 ปี", price: 2690, priceUnit: "แผง" },
  { id: "panel-ntype-585", category: "panel", name: "แผงโมโน N-type TOPCon 585W", spec: "ประสิทธิภาพ 22.6% · เสื่อมปีแรก ≤1%", warranty: "สินค้า 12 ปี / ผลผลิต 30 ปี", price: 3290, priceUnit: "แผง" },
  { id: "panel-bifacial-620", category: "panel", name: "แผง Bifacial N-type 620W กระจก 2 ชั้น", spec: "รับแสงสองหน้า เหมาะหลังคาโรงงาน/โรงจอดรถ", warranty: "สินค้า 15 ปี / ผลผลิต 30 ปี", price: 3890, priceUnit: "แผง" },
  { id: "inv-on-grid-5", category: "inverter", name: "อินเวอร์เตอร์ On-Grid 5 kW 1 เฟส", spec: "2 MPPT · WiFi Monitoring · อยู่ในบัญชีการไฟฟ้า", warranty: "10 ปี", price: 21900, priceUnit: "เครื่อง" },
  { id: "inv-on-grid-10", category: "inverter", name: "อินเวอร์เตอร์ On-Grid 10 kW 3 เฟส", spec: "2 MPPT · รองรับ Zero Export · IP66", warranty: "10 ปี", price: 34900, priceUnit: "เครื่อง" },
  { id: "inv-hybrid-6", category: "inverter", name: "อินเวอร์เตอร์ Hybrid 6 kW 1 เฟส", spec: "สลับไฟสำรอง <10 ms · ต่อแบต 48V", warranty: "10 ปี", price: 44900, priceUnit: "เครื่อง" },
  { id: "bat-lfp-5", category: "battery", name: "แบตเตอรี่ LiFePO4 5.12 kWh แขวนผนัง", spec: "51.2V 100Ah · 6,000 รอบ @80% DoD", warranty: "10 ปี", price: 32900, priceUnit: "ลูก" },
  { id: "bat-lfp-10", category: "battery", name: "แบตเตอรี่ LiFePO4 10.24 kWh แบบตั้งพื้น", spec: "51.2V 200Ah · BMS สื่อสารกับอินเวอร์เตอร์", warranty: "10 ปี", price: 59900, priceUnit: "ลูก" },
  { id: "mount-metal-sheet", category: "mounting", name: "ชุดรางอะลูมิเนียม หลังคาเมทัลชีท", spec: "ราง + L-feet + แคลมป์ + ยางกันรั่ว", warranty: "10 ปี", price: 690, priceUnit: "ต่อแผง" },
  { id: "mount-tile-hook", category: "mounting", name: "ชุดตะขอยึด หลังคากระเบื้องลอนคู่/คอนกรีต", spec: "ตะขอสเตนเลส 304 ไม่ต้องเจาะกระเบื้อง", warranty: "10 ปี", price: 890, priceUnit: "ต่อแผง" },
  { id: "mount-protection-box", category: "mounting", name: "ตู้ป้องกัน DC/AC ระบบ 1 เฟส", spec: "DC Breaker · Surge Protection · AC Breaker", warranty: "2 ปี", price: 6500, priceUnit: "ตู้" },
  { id: "kit-solar-pump", category: "kit", name: "ชุดปั๊มน้ำโซลาร์ DC 1.1 kW", spec: "ปั๊มบาดาล 2 นิ้ว + แผง 550W 4 แผง + กล่องควบคุม", warranty: "ปั๊ม 2 ปี · แผง 12 ปี", price: 28900, priceUnit: "ชุด" },
  { id: "kit-off-grid-1", category: "kit", name: "ชุด Off-Grid 1 kW สำหรับสวน/กระท่อม", spec: "แผง 2 แผง + อินเวอร์เตอร์ 1 kW + แบต 2.5 kWh", warranty: "1–10 ปี ตามอุปกรณ์", price: 34900, priceUnit: "ชุด" },
];
