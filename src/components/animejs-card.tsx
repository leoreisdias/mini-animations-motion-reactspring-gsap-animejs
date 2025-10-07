import { useEffect, useRef } from "react";
import { animate, spring } from "animejs";

export const AnimejsCard = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const animation = animate(ref.current!, {
      opacity: [0, 1],
      scale: [0.8, 1.05],
      duration: 900,
      ease: spring({ mass: 1, stiffness: 200, damping: 10 }),
    });

    return () => {
      animation.pause();
    };
  }, []);

  return (
    <div
      ref={ref}
      className="w-64 h-40 bg-blue-500 text-white flex items-center justify-center rounded-lg shadow-lg"
    >
      Animejs
    </div>
  );
};
