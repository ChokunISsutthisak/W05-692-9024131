# Next.js Charts API

โปรเจกต์ Next.js (App Router + TypeScript) สำหรับสร้าง API ข้อมูลกราฟ 3 รูปแบบ พร้อมหน้าแดชบอร์ดแสดงผลด้วย Chart.js

## การติดตั้งและรันโปรเจกต์

```bash
pnpm install
pnpm dev
```

เปิดดูหน้าเว็บได้ที่ `http://localhost:3000/charts`

## API Endpoints

1. **Bar Chart — ยอดขายสินค้าแยกตามหมวดหมู่**
   - `GET http://localhost:3000/api/charts/sales-by-category?year=2026`
2. **Line Chart — แนวโน้มรายได้และกำไรสุทธิรายเดือน**
   - `GET http://localhost:3000/api/charts/monthly-revenue?months=6`
3. **Doughnut Chart — สัดส่วนสถานะคำสั่งซื้อ**
   - `GET http://localhost:3000/api/charts/order-status`
