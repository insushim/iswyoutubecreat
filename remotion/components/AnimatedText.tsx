import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";

interface AnimatedTextProps {
  text: string;
  fontSize?: number;
  color?: string;
  animation?: "fadeIn" | "slideUp" | "typewriter" | "bounce";
  delay?: number;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  fontSize = 48,
  color = "#ffffff",
  animation = "fadeIn",
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const adjustedFrame = Math.max(0, frame - delay);

  let style: React.CSSProperties = {
    fontSize,
    color,
    fontWeight: 700,
    textShadow: "0 2px 10px rgba(0,0,0,0.5)",
  };

  switch (animation) {
    case "fadeIn": {
      const opacity = interpolate(adjustedFrame, [0, fps * 0.5], [0, 1], {
        extrapolateRight: "clamp",
      });
      style = { ...style, opacity };
      break;
    }
    case "slideUp": {
      const opacity = interpolate(adjustedFrame, [0, fps * 0.3], [0, 1], {
        extrapolateRight: "clamp",
      });
      const translateY = interpolate(adjustedFrame, [0, fps * 0.3], [50, 0], {
        extrapolateRight: "clamp",
      });
      style = { ...style, opacity, transform: `translateY(${translateY}px)` };
      break;
    }
    case "bounce": {
      const scale = spring({
        frame: adjustedFrame,
        fps,
        config: {
          damping: 10,
          stiffness: 100,
          mass: 0.5,
        },
      });
      style = { ...style, transform: `scale(${scale})` };
      break;
    }
    case "typewriter": {
      const charsToShow = Math.floor(
        interpolate(adjustedFrame, [0, fps * 2], [0, text.length], {
          extrapolateRight: "clamp",
        })
      );
      return (
        <span style={style}>
          {text.slice(0, charsToShow)}
          <span style={{ opacity: adjustedFrame % fps < fps / 2 ? 1 : 0 }}>|</span>
        </span>
      );
    }
  }

  return <span style={style}>{text}</span>;
};
