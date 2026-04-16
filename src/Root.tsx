import { Composition } from "remotion";
import { MiamiEats, MIAMI_EATS_DURATION_IN_FRAMES } from "./MiamiEats";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MiamiEats"
        component={MiamiEats}
        durationInFrames={MIAMI_EATS_DURATION_IN_FRAMES}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          restaurantName: "Calle Ocho Kitchen",
          tagline: "Bold flavors. Miami soul.",
          accentColor: "#FF6B35",
        }}
      />
    </>
  );
};
