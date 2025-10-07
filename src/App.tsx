import { useState } from "react";
import { AnimationContainer } from "./components/card";
import { MotionCard } from "./components/motion-card";
import { SpringCard } from "./components/spring-card";
import { GsapCard } from "./components/gsap-card";
import { AnimejsCard } from "./components/animejs-card";

export default function App() {
  const [reset, setReset] = useState(0);

  return (
    <AnimationContainer className="gap-10" key={reset}>
      <MotionCard />
      <SpringCard />
      <GsapCard />
      <AnimejsCard />

      <button onClick={() => setReset((old) => old + 1)}>Reset</button>
    </AnimationContainer>
  );
}
