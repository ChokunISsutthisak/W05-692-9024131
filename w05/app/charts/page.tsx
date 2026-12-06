"use client";

import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Bar, Line, Doughnut } from "react-chartjs-2";
import type { ChartApiResponse } from "@/types/chart";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function ChartsPage() {
  const [salesChart, setSalesChart] = useState<ChartApiResponse | null>(null);
  const [revenueChart, setRevenueChart] = useState<ChartApiResponse | null>(null);
  const [orderChart, setOrderChart] = useState<ChartApiResponse | null>(null);

  useEffect(() => {
    Promise.all([
      fetch("/api/charts/sales-by-category?year=2026").then((r) => r.json()),
      fetch("/api/charts/monthly-revenue?months=6").then((r) => r.json()),
      fetch("/api/charts/order-status").then((r) => r.json()),
    ]).then(([sales, revenue, orders]) => {
      setSalesChart(sales);
      setRevenueChart(revenue);
      setOrderChart(orders);
    });
  }, []);

  if (!salesChart || !revenueChart || !orderChart) {
    return <p className="p-8 text-slate-600">กำลังโหลดข้อมูลกราฟ...</p>;
  }

  return (
    <main className="mx-auto max-w-5xl space-y-8 p-8">
      <h1 className="text-2xl font-bold">แดชบอร์ดแสดงผลกราฟจาก Next.js API</h1>

      <section className="rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">{salesChart.title}</h2>
        <Bar data={{ labels: salesChart.labels, datasets: salesChart.datasets }} />
      </section>

      <section className="rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">{revenueChart.title}</h2>
        <Line data={{ labels: revenueChart.labels, datasets: revenueChart.datasets }} />
      </section>

      <section className="mx-auto max-w-md rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">{orderChart.title}</h2>
        <Doughnut data={{ labels: orderChart.labels, datasets: orderChart.datasets }} />
      </section>
    </main>
  );
}
