import { useEffect, useRef } from "react";
import { Box } from "@chakra-ui/react";
import { gsap, ScrollTrigger, useGsapReady } from "@/hooks/useGsap";
import { useContent } from "@/store/contentStore";
import pioviImg from "@/assets/piovi.webp";

export function CinematicTransition() {
  useGsapReady();
  const { player } = useContent();
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const bg = el.querySelector(".bg-fill");
      const photo = el.querySelector(".cine-photo");
      const headline = el.querySelector(".cine-headline");
      const sub = el.querySelector(".cine-sub");

      gsap.set(photo, { yPercent: -110, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "+=160%",
          pin: true,
          scrub: 1,
        },
      });

      tl.to(photo, { yPercent: 0, opacity: 1, ease: "power2.out", duration: 0.4 }, 0)
        .fromTo(bg, { yPercent: 100 }, { yPercent: 0, ease: "none", duration: 0.8 }, 0.25)
        .to(photo, { scale: 1.05, y: -20, ease: "none", duration: 0.8 }, 0.4)
        .fromTo(headline, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, ease: "power2.out", duration: 0.5 }, 0.55)
        .fromTo(sub, { yPercent: 80, opacity: 0 }, { yPercent: 0, opacity: 1, ease: "power2.out", duration: 0.5 }, 0.7);

      return () => ScrollTrigger.refresh();
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <Box
      ref={root}
      position="relative"
      h="100vh"
      w="100%"
      overflow="hidden"
      bg="var(--paper)"
    >
      {/* Sliding blue background */}
      <Box
        className="bg-fill grain"
        position="absolute"
        top={0}
        bottom={0}
        left={0}
        right={0}
        zIndex={0}
        bg="var(--club)"
      >
        <Box
          position="absolute"
          top={0}
          bottom={0}
          left={0}
          right={0}
          sx={{
            background: "linear-gradient(to bottom, var(--club-deep), var(--club), var(--club-deep))",
          }}
        />
      </Box>

      {/* Photo */}
      <Box
        position="absolute"
        top={0}
        bottom={0}
        left={0}
        right={0}
        zIndex={10}
        display="flex"
        alignItems="flex-end"
        justifyContent="center"
      >
        <Box
          as="img"
          src={pioviImg}
          alt={player.fullName}
          loading="lazy"
          className="cine-photo obj-contain obj-bottom"
          h="88vh"
          w="auto"
          sx={{ filter: "drop-shadow(0 40px 80px rgba(0,0,0,0.5))" }}
          width={940}
          height={1280}
        />
      </Box>

      {/* Headline */}
      <Box
        position="absolute"
        left={0}
        right={0}
        top="14%"
        zIndex={20}
        display="flex"
        flexDirection="column"
        alignItems="center"
        px={6}
        textAlign="center"
      >
        <Box
          as="span"
          className="cine-sub font-condensed"
          mb={4}
          display="inline-block"
          fontSize="xs"
          textTransform="uppercase"
          letterSpacing="0.5em"
          color="var(--paper-70)"
        >
          Capítulo 01
        </Box>
        <Box
          as="h2"
          className="cine-headline font-display"
          maxW="16ch"
          fontSize={{ base: "4xl", sm: "6xl", md: "7xl", lg: "8xl" }}
          fontWeight={900}
          lineHeight="0.95"
          color="var(--paper)"
        >
          Del área propia
          <br />
          al área{" "}
          <Box as="span" fontStyle="italic" color="var(--flame)">
            rival
          </Box>
          .
        </Box>
      </Box>

      {/* Corner index labels */}
      <Box
        position="absolute"
        bottom={8}
        left={8}
        zIndex={20}
        display={{ base: "none", md: "block" }}
        pointerEvents="none"
      >
        <Box
          as="p"
          className="font-condensed"
          fontSize="xs"
          textTransform="uppercase"
          letterSpacing="0.4em"
          color="var(--paper-60)"
        >
          01 — Presentación
        </Box>
      </Box>
      <Box
        position="absolute"
        bottom={8}
        right={8}
        zIndex={20}
        display={{ base: "none", md: "block" }}
        pointerEvents="none"
      >
        <Box
          as="p"
          className="font-condensed"
          fontSize="xs"
          textTransform="uppercase"
          letterSpacing="0.4em"
          color="var(--paper-60)"
        >
          {player.fullName}
        </Box>
      </Box>
    </Box>
  );
}
