export interface ChartDataset {
  label: string;
  data: number[];
  backgroundColor: string | string[];
  borderColor?: string;
}

export interface ChartApiResponse<T = Record<string, unknown>> {
  chartType: "bar" | "line" | "doughnut";
  title: string;
  labels: string[];
  datasets: ChartDataset[];
  summary: T;
}
