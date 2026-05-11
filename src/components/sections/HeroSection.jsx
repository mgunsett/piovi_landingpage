import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Box, Flex } from "@chakra-ui/react";
import { gsap, ScrollTrigger, useGsapReady } from "@/hooks/useGsap";
import { Marquee } from "@/components/Marquee";
import { useContent } from "@/store/contentStore";
import pioviImg from "@/assets/piovi.webp";

export function HeroSection() {
  useGsapReady();
  const { player } = useContent();
  const root = useRef(null);
  const photoRef = useRef(null);
  const photoWrapRef = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      // Intro timeline
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".hero-kicker", { y: 30, opacity: 0, duration: 1 })
        .from(
          ".hero-title-letter",
          { yPercent: 110, duration: 1.4, stagger: 0.06 },
          "-=0.7",
        )
        .from(
          photoRef.current,
          { y: 80, scale: 0.96, opacity: 0, duration: 1.6 },
          "-=1.2",
        )
        .from(
          ".hero-meta > *",
          { y: 20, opacity: 0, duration: 0.8, stagger: 0.1 },
          "-=1.0",
        );

      // Idle float
      gsap.to(photoRef.current, {
        y: -14,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Scroll-exit pin
      gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "+=90%",
          pin: true,
          pinSpacing: true,
          scrub: true,
          anticipatePin: 1,
        },
      })
        .to(photoWrapRef.current, { yPercent: 95, opacity: 0, ease: "none" }, 0)
        .to(".hero-meta",  { opacity: 0, y: 30, ease: "none" }, 0)
        .to(".hero-kicker", { opacity: 0, ease: "none" }, 0);

      return () => ScrollTrigger.refresh();
    }, el);
    return () => ctx.revert();
  }, [player.shortName]);

  const letters = player.shortName.split("");

  return (
    <Box
      ref={root}
      as="section"
      position="relative"
      minH="100vh"
      overflow="hidden"
      bg="var(--paper)"
      color="var(--ink)"
    >
      {/* Left vertical text */}
      <Box
        position="absolute"
        left={6}
        top="50%"
        display={{ base: "none", md: "block" }}
        pointerEvents="none"
        sx={{ transform: "translateY(-50%)" }}
      >
        <Box
          as="span"
          className="vert-text font-condensed"
          fontSize="xs"
          textTransform="uppercase"
          letterSpacing="0.4em"
          color="var(--newsprint)"
        >
          Edición · Temporada 2024/25
        </Box>
      </Box>

      {/* Right vertical text */}
      <Box
        position="absolute"
        right={6}
        top="50%"
        display={{ base: "none", md: "block" }}
        pointerEvents="none"
        sx={{ transform: "translateY(-50%)" }}
      >
        <Box
          as="span"
          className="vert-text font-condensed"
          fontSize="xs"
          textTransform="uppercase"
          letterSpacing="0.4em"
          color="var(--newsprint)"
        >
          {player.currentClub} · {player.league}
        </Box>
      </Box>

      {/* Kicker */}
      <Box
        className="hero-kicker"
        position="absolute"
        left="50%"
        top="7rem"
        textAlign="center"
        sx={{ transform: "translateX(-50%)" }}
      >
        <Box
          as="p"
          className="font-condensed"
          fontSize="xs"
          textTransform="uppercase"
          letterSpacing="0.5em"
          color="var(--newsprint)"
        >
          Player Profile · N.º {player.number}
        </Box>
      </Box>

      {/* Title */}
      <Box
        position="absolute"
        left={0}
        right={0}
        top={{ base: "18%", sm: "22%" }}
        display="flex"
        justifyContent="center"
        px={4}
      >
        <Box
          as="h1"
          userSelect="none"
          textAlign="center"
          className="font-display"
          fontSize={{ base: "22vw", md: "18vw" }}
          fontWeight={900}
          lineHeight="0.85"
          letterSpacing="-0.03em"
          color="var(--ink)"
        >
          {letters.map((l, i) => (
            <Box
              key={i}
              as="span"
              display="inline-block"
              overflow="hidden"
              verticalAlign="bottom"
            >
              <Box as="span" className="hero-title-letter" display="inline-block">
                {l}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Photo */}
      <Box
        ref={photoWrapRef}
        position="absolute"
        left={0}
        right={0}
        bottom={20}
        display="flex"
        justifyContent="center"
        sx={{ willChange: "transform" }}
      >
        <Box
          ref={photoRef}
          as="img"
          src={pioviImg}
          alt={`${player.fullName}, ${player.position} de ${player.currentClub}`}
          position="relative"
          zIndex={10}
          h="70vh"
          w="auto"
          className="obj-contain"
          sx={{ filter: "drop-shadow(0 30px 60px rgba(10,10,10,0.25))" }}
          width={500}
          height={600}
        />
      </Box>

      {/* Bottom meta bar */}
      <Box
        className="hero-meta"
        position="absolute"
        left={0}
        right={0}
        bottom={10}
        zIndex={20}
        mx="auto"
        maxW="1400px"
        display="flex"
        alignItems="flex-end"
        justifyContent="space-between"
        pointerEvents="none"
        px={{ base: 6, md: 12 }}
      >
        {/* Position */}
        <Box
          maxW="18ch"
          borderLeft="2px solid"
          borderColor="var(--flame)"
          pl={4}
        >
          <Box
            as="p"
            className="font-condensed"
            fontSize="10px"
            textTransform="uppercase"
            letterSpacing="0.3em"
            color="var(--newsprint)"
          >
            Posición
          </Box>
          <Box
            as="p"
            className="font-condensed"
            fontSize={{ base: "md", md: "lg" }}
            textTransform="uppercase"
            letterSpacing="0.05em"
            color="var(--ink)"
          >
            {player.positionShort}
          </Box>
        </Box>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
        >
          <Box display={{ base: "none", md: "flex" }} alignItems="center" gap={2}>
            <Box h="1px" w="2.5rem" bg="var(--ink)" />
            <Box
              as="span"
              className="font-condensed"
              fontSize="10px"
              textTransform="uppercase"
              letterSpacing="0.4em"
              color="var(--newsprint)"
            >
              Scroll
            </Box>
          </Box>
        </motion.div>

        {/* Dorsal */}
        <Box textAlign="right">
          <Box
            as="p"
            className="font-condensed"
            fontSize="10px"
            textTransform="uppercase"
            letterSpacing="0.3em"
            color="var(--newsprint)"
          >
            Dorsal
          </Box>
          <Box
            as="p"
            className="font-display"
            fontSize={{ base: "3xl", md: "4xl" }}
            fontWeight={900}
            lineHeight={1}
            color="var(--flame)"
          >
            {player.number}
          </Box>
        </Box>
      </Box>

      {/* Marquee ticker */}
      <Box
        position="absolute"
        left={0}
        right={0}
        bottom={0}
        zIndex={30}
        borderTop="1px solid"
        borderColor="var(--ink-15)"
        bg="var(--paper)"
        py={3}
      >
        <Marquee
          className="font-condensed"
          items={[
            player.currentClub.toUpperCase(),
            "LA MÁQUINA CEMENTERA",
            `#${player.number} ${player.shortName}`,
            player.nationality.toUpperCase(),
            player.positionShort,
            player.league.toUpperCase(),
          ]}
        />
      </Box>
    </Box>
  );
}
