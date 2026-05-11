import { useEffect, useRef } from "react";
import { Box, Grid, GridItem, Flex } from "@chakra-ui/react";
import { gsap, useGsapReady } from "@/hooks/useGsap";
import { useContent } from "@/store/contentStore";
import { RevealText } from "@/components/RevealText";

export function CareerSection() {
  useGsapReady();
  const { clubs } = useContent();
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const line = el.querySelector(".timeline-line");
      if (line) {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: "top",
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 60%",
              end: "bottom 80%",
              scrub: true,
            },
          },
        );
      }
      gsap.from(".club-row", {
        opacity: 0,
        y: 60,
        duration: 1,
        stagger: 0.15,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 70%" },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <Box
      ref={root}
      as="section"
      id="trayectoria"
      position="relative"
      bg="var(--paper)"
      px={{ base: 6, md: 12 }}
      py={{ base: 24, md: 32 }}
      color="var(--ink)"
    >
      <Box mx="auto" maxW="1400px">
        {/* Header */}
        <Grid templateColumns={{ base: "1fr", md: "repeat(12, 1fr)" }} gap={8}>
          <GridItem colSpan={{ base: 1, md: 3 }}>
            <Box
              as="p"
              className="font-condensed"
              fontSize="xs"
              textTransform="uppercase"
              letterSpacing="0.4em"
              color="var(--newsprint)"
            >
              04 — Trayectoria
            </Box>
            <Box mt={4} h="1px" w={20} bg="var(--flame)" />
          </GridItem>
          <GridItem colSpan={{ base: 1, md: 9 }}>
            <Box
              as="h2"
              className="font-display"
              fontSize={{ base: "4xl", sm: "6xl", md: "7xl" }}
              fontWeight={900}
              lineHeight="0.95"
            >
              <RevealText>Una década</RevealText>{" "}
              <RevealText delay={0.15}>
                <Box as="span" fontStyle="italic" color="var(--club)">
                  en cancha
                </Box>
                .
              </RevealText>
            </Box>
          </GridItem>
        </Grid>

        {/* Timeline */}
        <Box
          position="relative"
          mt={20}
          pl={{ base: 10, md: 24 }}
        >
          {/* Vertical line */}
          <Box
            className="timeline-line"
            position="absolute"
            left={{ base: 0, md: 10 }}
            top={0}
            h="100%"
            w="2px"
            bg="var(--ink-20)"
          />

          {clubs.map((club, i) => (
            <Grid
              key={club.id}
              className="club-row"
              position="relative"
              templateColumns={{ base: "1fr", md: "repeat(12, 1fr)" }}
              gap={6}
              borderBottom="1px solid"
              borderColor="var(--ink-10)"
              py={12}
            >
              {/* Bullet */}
              <Box
                position="absolute"
                left={{ base: "-6px", md: "-5px" }}
                top={12}
                h={3}
                w={3}
                borderRadius="full"
                bg="var(--flame)"
              />

              {/* Years + Country */}
              <GridItem colSpan={{ base: 1, md: 3 }}>
                <Box
                  as="p"
                  className="font-condensed"
                  fontSize="xs"
                  textTransform="uppercase"
                  letterSpacing="0.3em"
                  color="var(--newsprint)"
                >
                  {club.years}
                </Box>
                <Box
                  as="p"
                  mt={1}
                  className="font-condensed"
                  fontSize="sm"
                  textTransform="uppercase"
                  color="var(--ink-60)"
                >
                  {club.country}
                </Box>
              </GridItem>

              {/* Crest + Name */}
              <GridItem colSpan={{ base: 1, md: 5 }}>
                <Flex alignItems="center" gap={6}>
                  <Box
                    as="img"
                    src={club.crest}
                    alt={`${club.name} escudo`}
                    loading="lazy"
                    h={{ base: 20, md: 24 }}
                    w={{ base: 20, md: 24 }}
                    flexShrink={0}
                    className="obj-contain"
                    width={96}
                    height={96}
                  />
                  <Box>
                    <Box
                      as="h3"
                      className="font-display"
                      fontSize={{ base: "2xl", md: "4xl" }}
                      fontWeight={900}
                    >
                      {club.name}
                    </Box>
                    <Box
                      as="p"
                      mt={1}
                      maxW="40ch"
                      fontSize="sm"
                      color="var(--ink-70)"
                    >
                      {club.highlight}
                    </Box>
                  </Box>
                </Flex>
              </GridItem>

              {/* Stats */}
              <GridItem colSpan={{ base: 1, md: 4 }}>
                <Grid templateColumns="repeat(2, 1fr)" gap={4}>
                  <Box>
                    <Box
                      as="p"
                      className="font-condensed"
                      fontSize="10px"
                      textTransform="uppercase"
                      letterSpacing="0.3em"
                      color="var(--newsprint)"
                    >
                      Partidos
                    </Box>
                    <Box
                      as="p"
                      className="font-display"
                      fontSize={{ base: "3xl", md: "4xl" }}
                      fontWeight={900}
                    >
                      {club.matches}
                    </Box>
                  </Box>
                  <Box>
                    <Box
                      as="p"
                      className="font-condensed"
                      fontSize="10px"
                      textTransform="uppercase"
                      letterSpacing="0.3em"
                      color="var(--newsprint)"
                    >
                      Goles
                    </Box>
                    <Box
                      as="p"
                      className="font-display"
                      fontSize={{ base: "3xl", md: "4xl" }}
                      fontWeight={900}
                    >
                      {club.goals}
                    </Box>
                  </Box>
                </Grid>
              </GridItem>

              {/* Ghost index */}
              <Box
                position="absolute"
                right={0}
                top={12}
                display={{ base: "none", md: "block" }}
                className="font-display"
                fontSize="7xl"
                fontWeight={900}
                color="var(--ink)"
                sx={{ opacity: 0.05 }}
              >
                0{i + 1}
              </Box>
            </Grid>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
