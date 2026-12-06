import { NextResponse } from "next/server";
import type { ChartApiResponse } from "@/types/chart";

export async function GET() {
  const labels = ["จัดส่งสำเร็จ", "กำลังจัดส่ง", "รอดำเนินการ", "ยกเลิก"];
  const data = [640, 185, 110, 65];
  const totalOrders = data.reduce((sum, val) => sum + val, 0);
  const completedRatePercent = Number(((data[0] / totalOrders) * 100).toFixed(1));

  const payload: ChartApiResponse = {
    chartType: "doughnut",
    title: "สัดส่วนสถานะคำสั่งซื้อทั้งหมด",
    labels,
    datasets: [
      {
        label: "จำนวนคำสั่งซื้อ (รายการ)",
        data,
        backgroundColor: ["#10B981", "#3B82F6", "#F59E0B", "#EF4444"],
      },
    ],
    summary: {
      totalOrders,
      completedRatePercent,
    },
  };

  return NextResponse.json(payload, { status: 200 });
}
