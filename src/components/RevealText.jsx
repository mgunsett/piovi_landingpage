import { useEffect, useRef } from "react";
import { Box } from "@chakra-ui/react";
import { gsap, useGsapReady } from "@/hooks/useGsap";

/**
 * Clip-path reveal driven by GSAP when element enters viewport.
 */
export function RevealText({ children, as: Tag = "span", className, delay = 0 }) {
  useGsapReady();
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.1,
          ease: "expo.out",
          delay,
          scrollTrigger: { trigger: el, start: "top 90%" },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [delay]);

  return (
    <Box as="span" display="inline-block" overflow="hidden" verticalAlign="bottom">
      <Box
        ref={ref}
        as={Tag}
        display="inline-block"
        className={className}
        sx={{ willChange: "transform" }}
      >
        {children}
      </Box>
    </Box>
  );
}
