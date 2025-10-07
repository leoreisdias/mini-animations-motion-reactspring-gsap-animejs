import gsap from "gsap";
import { useLayoutEffect, useRef } from "react";

export const GsapCard = () => {
  const el = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(el.current, {
        opacity: 0,
        scale: 0.8,
        transformOrigin: "50% 50%",
      });
      gsap.to(el.current, {
        opacity: 1,
        scale: 1.05,
        duration: 1.4,
        ease: "elastic.out(1.1, 0.4)",
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={el}
      className="w-64 h-40 bg-blue-500 text-white flex items-center justify-center rounded-lg shadow-lg"
    >
      Gsap
    </div>
  );
};
