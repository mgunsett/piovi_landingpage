import { useEffect, useRef } from "react";
import { Box } from "@chakra-ui/react";
import { gsap, useGsapReady } from "@/hooks/useGsap";

export function StatCounter({ value, suffix = "", className, duration = 2 }) {
  useGsapReady();
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obj = { v: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        v: value,
        duration,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 85%" },
        onUpdate: () => {
          el.textContent = Math.round(obj.v).toLocaleString("es-AR") + suffix;
        },
      });
    }, el);
    return () => ctx.revert();
  }, [value, suffix, duration]);

  return (
    <Box
      ref={ref}
      as="span"
      className={className}
      sx={{ fontVariantNumeric: "tabular-nums" }}
    >
      0{suffix}
    </Box>
  );
}
