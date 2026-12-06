import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 p-8">
      <h1 className="text-2xl font-bold">Next.js Charts API</h1>
      <p className="text-slate-600">
        โปรเจกต์ตัวอย่าง API สำหรับสร้างกราฟ 3 เส้น (Bar, Line, Doughnut)
      </p>

      <div className="space-y-2 rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="font-semibold">API Endpoints</h2>
        <ul className="list-disc space-y-1 pl-5 font-mono text-sm text-blue-600">
          <li>
            <a href="/api/charts/sales-by-category?year=2026" target="_blank">
              GET /api/charts/sales-by-category?year=2026
            </a>
          </li>
          <li>
            <a href="/api/charts/monthly-revenue?months=6" target="_blank">
              GET /api/charts/monthly-revenue?months=6
            </a>
          </li>
          <li>
            <a href="/api/charts/order-status" target="_blank">
              GET /api/charts/order-status
            </a>
          </li>
        </ul>
      </div>

      <Link
        href="/charts"
        className="inline-block rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700"
      >
        เปิดหน้าแดชบอร์ดแสดงกราฟ (/charts)
      </Link>
    </main>
  );
}
