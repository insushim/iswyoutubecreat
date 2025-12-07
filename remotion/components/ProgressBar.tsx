import { AbsoluteFill } from "remotion";

interface ProgressBarProps {
  progress: number; // 0 to 1
  color?: string;
  height?: number;
  position?: "top" | "bottom";
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  color = "#667EEA",
  height = 4,
  position = "bottom",
}) => {
  const clampedProgress = Math.max(0, Math.min(1, progress));

  return (
    <AbsoluteFill
      style={{
        justifyContent: position === "top" ? "flex-start" : "flex-end",
        alignItems: "stretch",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: "100%",
          height,
          backgroundColor: "rgba(255, 255, 255, 0.2)",
        }}
      >
        <div
          style={{
            width: `${clampedProgress * 100}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${color} 0%, ${color}CC 100%)`,
            transition: "width 0.1s ease-out",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
