import { NextRequest, NextResponse } from "next/server";
import type { ChartApiResponse } from "@/types/chart";

const ALL_MONTHS = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];
const ALL_REVENUE = [118000, 124000, 132000, 129000, 141000, 139000, 145000, 162000, 158000, 189000, 215000, 248000];
const ALL_PROFIT = [33000, 35000, 38000, 36500, 41000, 40000, 42000, 48500, 46000, 58000, 69000, 82000];

export async function GET(request: NextRequest) {
  const rawMonths = Number(request.nextUrl.searchParams.get("months") ?? "6");
  const months = Number.isNaN(rawMonths) ? 6 : Math.min(Math.max(rawMonths, 3), 12);

  const labels = ALL_MONTHS.slice(-months);
  const revenue = ALL_REVENUE.slice(-months);
  const profit = ALL_PROFIT.slice(-months);

  const totalRevenue = revenue.reduce((sum, val) => sum + val, 0);
  const totalProfit = profit.reduce((sum, val) => sum + val, 0);
  const averageMarginPercent = Number(((totalProfit / totalRevenue) * 100).toFixed(1));

  const payload: ChartApiResponse = {
    chartType: "line",
    title: `แนวโน้มรายได้และกำไรสุทธิรายเดือน (${months} เดือนล่าสุด)`,
    labels,
    datasets: [
      {
        label: "รายได้รวม (บาท)",
        data: revenue,
        borderColor: "#2563EB",
        backgroundColor: "rgba(37, 99, 235, 0.1)",
      },
      {
        label: "กำไรสุทธิ (บาท)",
        data: profit,
        borderColor: "#10B981",
        backgroundColor: "rgba(16, 185, 129, 0.1)",
      },
    ],
    summary: {
      months,
      totalRevenue,
      totalProfit,
      averageMarginPercent,
    },
  };

  return NextResponse.json(payload, { status: 200 });
}
