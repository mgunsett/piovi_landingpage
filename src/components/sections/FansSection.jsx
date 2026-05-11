import { motion } from "framer-motion";
import { Box, Grid } from "@chakra-ui/react";
import { StatCounter } from "@/components/StatCounter";
import { useContent } from "@/store/contentStore";
import { RevealText } from "@/components/RevealText";

export function FansSection() {
  const { social } = useContent();

  return (
    <Box
      as="section"
      position="relative"
      bg="var(--club-deep)"
      px={{ base: 6, md: 12 }}
      py={{ base: 24, md: 32 }}
      color="var(--paper)"
    >
      {/* Grain overlay */}
      <Box
        className="grain"
        position="absolute"
        top={0}
        bottom={0}
        left={0}
        right={0}
        pointerEvents="none"
      />

      <Box position="relative" mx="auto" maxW="1400px">
        <Grid
          templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
          gap={12}
          alignItems="center"
        >
          {/* Left: text + counter */}
          <Box>
            <Box
              as="p"
              className="font-condensed"
              fontSize="xs"
              textTransform="uppercase"
              letterSpacing="0.4em"
              color="var(--paper-60)"
            >
              10 — La hinchada
            </Box>
            <Box mt={4} h="1px" w={20} bg="var(--flame)" />

            <Box
              as="h2"
              mt={8}
              className="font-display"
              fontSize={{ base: "5xl", md: "7xl" }}
              fontWeight={900}
              lineHeight="0.95"
            >
              <RevealText>Una comunidad</RevealText>{" "}
              <RevealText delay={0.15}>
                <Box as="span" fontStyle="italic" color="var(--flame)">
                  global
                </Box>
                .
              </RevealText>
            </Box>

            <Box
              as="p"
              mt={6}
              maxW="45ch"
              color="var(--paper-75)"
              fontFamily="var(--font-body)"
            >
              Cada partido, cada gol, cada gesto. La gente acompaña desde
              cualquier rincón del mundo.
            </Box>

            {/* Followers counter */}
            <Box mt={10} display="flex" alignItems="baseline" gap={4}>
              <Box
                as="span"
                className="font-display"
                fontSize={{ base: "7xl", md: "8xl" }}
                fontWeight={900}
                color="var(--flame)"
              >
                <StatCounter value={social.followers} duration={2.5} />
              </Box>
              <Box
                as="span"
                className="font-condensed"
                fontSize="sm"
                textTransform="uppercase"
                letterSpacing="0.3em"
                color="var(--paper-70)"
              >
                seguidores
              </Box>
            </Box>
          </Box>

          {/* Right: hashtag display */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              aspectRatio: "1/1",
            }}
          >
            {/* Ghost text */}
            <Box
              as="span"
              className="font-display"
              fontSize={{ base: "32vw", md: "18vw" }}
              fontWeight={900}
              lineHeight={1}
              color="var(--paper-5)"
              aria-hidden="true"
            >
              {social.hashtag}
            </Box>
            {/* Real text on top */}
            <Box
              position="absolute"
              top={0}
              bottom={0}
              left={0}
              right={0}
              display="flex"
              alignItems="center"
              justifyContent="center"
              className="font-display"
              fontSize={{ base: "5xl", md: "7xl" }}
              fontWeight={900}
              color="var(--paper)"
            >
              {social.hashtag}
            </Box>
          </motion.div>
        </Grid>
      </Box>
    </Box>
  );
}
