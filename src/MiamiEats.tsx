import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Total duration: 5 seconds at 30fps
export const MIAMI_EATS_DURATION_IN_FRAMES = 150;

type Props = {
  restaurantName: string;
  tagline: string;
  accentColor: string;
};

// ── Scene 1: Logo reveal (frames 0–59) ─────────────────────────────────────

const LogoReveal: React.FC<{ name: string; accentColor: string }> = ({
  name,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 24,
      }}
    >
      {/* Animated plate icon */}
      <div
        style={{
          fontSize: 120,
          transform: `scale(${scale})`,
          opacity,
        }}
      >
        🍽️
      </div>

      {/* Restaurant name */}
      <div
        style={{
          fontFamily: "Georgia, serif",
          fontSize: 80,
          fontWeight: "bold",
          color: "#fff",
          letterSpacing: 4,
          transform: `scale(${scale})`,
          opacity,
          textAlign: "center",
          textShadow: `0 0 40px ${accentColor}88`,
        }}
      >
        {name}
      </div>

      {/* Accent underline */}
      <div
        style={{
          width: interpolate(frame, [10, 40], [0, 400], {
            extrapolateRight: "clamp",
          }),
          height: 4,
          background: accentColor,
          borderRadius: 2,
        }}
      />
    </AbsoluteFill>
  );
};

// ── Scene 2: Dish showcase (frames 60–119) ─────────────────────────────────

const DishShowcase: React.FC<{ accentColor: string }> = ({ accentColor }) => {
  const frame = useCurrentFrame();

  const dishes = [
    { emoji: "🥘", label: "Ropa Vieja" },
    { emoji: "🦐", label: "Garlic Shrimp" },
    { emoji: "🍹", label: "Mojito" },
  ];

  return (
    <AbsoluteFill
      style={{
        background: "#0f0f0f",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 60,
      }}
    >
      {dishes.map((dish, i) => {
        const delayedFrame = Math.max(0, frame - i * 12);
        const cardOpacity = interpolate(delayedFrame, [0, 20], [0, 1], {
          extrapolateRight: "clamp",
        });
        const cardY = interpolate(delayedFrame, [0, 20], [60, 0], {
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={dish.label}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 20,
              opacity: cardOpacity,
              transform: `translateY(${cardY}px)`,
              background: "#1a1a1a",
              borderRadius: 24,
              width: 380,
              height: 300,
              border: `2px solid ${accentColor}44`,
              boxShadow: `0 0 40px ${accentColor}22`,
            }}
          >
            <span style={{ fontSize: 80, lineHeight: 1 }}>{dish.emoji}</span>
            <span
              style={{
                color: "#fff",
                fontSize: 28,
                fontFamily: "Georgia, serif",
                fontWeight: "bold",
              }}
            >
              {dish.label}
            </span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ── Scene 3: Call to action (frames 120–149) ───────────────────────────────

const CallToAction: React.FC<{ tagline: string; accentColor: string }> = ({
  tagline,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pulse = spring({
    frame: frame % 30,
    fps,
    config: { damping: 10, stiffness: 200 },
  });

  const textOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const bgOpacity = interpolate(frame, [20, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: accentColor,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 32,
      }}
    >
      <div
        style={{
          fontFamily: "Georgia, serif",
          fontSize: 72,
          fontWeight: "bold",
          color: "#fff",
          textAlign: "center",
          opacity: textOpacity,
          padding: "0 100px",
          lineHeight: 1.3,
          textShadow: "0 4px 20px rgba(0,0,0,0.3)",
        }}
      >
        {tagline}
      </div>

      <div
        style={{
          background: "#fff",
          color: accentColor,
          fontFamily: "Arial, sans-serif",
          fontWeight: "bold",
          fontSize: 36,
          padding: "20px 60px",
          borderRadius: 60,
          opacity: bgOpacity,
          transform: `scale(${0.9 + pulse * 0.1})`,
          letterSpacing: 2,
        }}
      >
        ORDER NOW
      </div>
    </AbsoluteFill>
  );
};

// ── Main composition ────────────────────────────────────────────────────────

export const MiamiEats: React.FC<Props> = ({
  restaurantName,
  tagline,
  accentColor,
}) => {
  return (
    <AbsoluteFill>
      {/* Scene 1: Logo reveal — frames 0 to 59 */}
      <Sequence from={0} durationInFrames={60}>
        <LogoReveal name={restaurantName} accentColor={accentColor} />
      </Sequence>

      {/* Scene 2: Dish showcase — frames 60 to 119 */}
      <Sequence from={60} durationInFrames={60}>
        <DishShowcase accentColor={accentColor} />
      </Sequence>

      {/* Scene 3: Call to action — frames 120 to 149 */}
      <Sequence from={120} durationInFrames={30}>
        <CallToAction tagline={tagline} accentColor={accentColor} />
      </Sequence>
    </AbsoluteFill>
  );
};
