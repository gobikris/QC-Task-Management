import { cn } from "@/lib/utils";

interface CircularProgressProps {
  value: number;
  total: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
  color?: "green" | "red" | "yellow" | "blue";
}

export function CircularProgress({
  value,
  total,
  size = 60,
  strokeWidth = 6,
  className,
  color = "blue",
}: CircularProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const percentage = total > 0 ? (value / total) * 100 : 0;
  const offset = circumference - (percentage / 100) * circumference;

  const colorMap = {
    green: {
      stroke: "#22c55e",
      bg: "#dcfce7",
      text: "#16a34a",
    },
    red: {
      stroke: "#ef4444",
      bg: "#fee2e2",
      text: "#dc2626",
    },
    yellow: {
      stroke: "#eab308",
      bg: "#fef9c3",
      text: "#ca8a04",
    },
    blue: {
      stroke: "#3b82f6",
      bg: "#dbeafe",
      text: "#2563eb",
    },
  };

  const colors = colorMap[color];

  return (
    <div
      className={cn("relative inline-flex items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        className="transform -rotate-90"
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill={colors.bg}
          stroke={colors.bg}
          strokeWidth={strokeWidth}
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={colors.stroke}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-500 ease-in-out"
        />
      </svg>
      <div
        className="absolute inset-0 flex items-center justify-center font-bold"
        style={{ color: colors.text, fontSize: Math.min(size * 0.22, 16) }}
      >
        {value}/{total}
      </div>
    </div>
  );
}
