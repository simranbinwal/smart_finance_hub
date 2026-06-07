import { TrendPoint } from "@/types/finance";

type TrendChartProps = {
  data: TrendPoint[];
  colorClassName?: string;
};

export function TrendChart({
  data,
  colorClassName = "stroke-teal-500"
}: TrendChartProps) {
  if (data.length === 0) return null;

  const width = 140;
  const height = 48;
  const min = Math.min(...data.map((point) => point.value));
  const max = Math.max(...data.map((point) => point.value));
  const range = Math.max(max - min, 1);

  const points = data
    .map((point, index) => {
      const x = (index / Math.max(data.length - 1, 1)) * width;
      const y = height - ((point.value - min) / range) * height;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-14 w-full overflow-visible"
      aria-hidden="true"
    >
      <polyline
        fill="none"
        strokeWidth="3"
        points={points}
        className={colorClassName}
      />
    </svg>
  );
}
