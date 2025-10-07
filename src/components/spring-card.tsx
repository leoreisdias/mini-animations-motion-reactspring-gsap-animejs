import { animated, useSpring } from "@react-spring/web";
import { Card } from "./card";

export const SpringCard = () => {
  const style = useSpring({
    from: {
      opacity: 0,
      scale: 0.8,
    },
    to: {
      opacity: 1,
      scale: 1.05,
    },
    config: {
      tension: 200,
      friction: 10,
      mass: 1,
      precision: 0.0005,
    },
  });

  return (
    <animated.div style={{ ...style }}>
      <Card>Spring</Card>
    </animated.div>
  );
};
