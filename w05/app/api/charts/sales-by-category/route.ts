import { NextRequest, NextResponse } from "next/server";
import type { ChartApiResponse } from "@/types/chart";

export async function GET(request: NextRequest) {
  const yearParam = Number(request.nextUrl.searchParams.get("year") ?? "2026");
  const year = Number.isNaN(yearParam) ? 2026 : yearParam;

  const labels = [
    "อาหารและเครื่องดื่ม",
    "อิเล็กทรอนิกส์",
    "เสื้อผ้าแฟชั่น",
    "ของใช้ในบ้าน",
    "หนังสือและเครื่องเขียน",
  ];

  const dataByYear: Record<number, number[]> = {
    2025: [110000, 185000, 89000, 68000, 49000],
    2026: [125000, 210000, 98000, 76000, 54000],
  };

  const data = dataByYear[year] ?? dataByYear[2026];
  const totalSales = data.reduce((sum, val) => sum + val, 0);
  const topIndex = data.indexOf(Math.max(...data));

  const payload: ChartApiResponse = {
    chartType: "bar",
    title: `ยอดขายสินค้าแยกตามหมวดหมู่ (ปี ${year})`,
    labels,
    datasets: [
      {
        label: "ยอดขาย (บาท)",
        data,
        backgroundColor: ["#3B82F6", "#10B981", "#F59E0B", "#8B5CF6", "#EC4899"],
      },
    ],
    summary: {
      year,
      totalSales,
      topCategory: labels[topIndex],
    },
  };

  return NextResponse.json(payload, { status: 200 });
}
