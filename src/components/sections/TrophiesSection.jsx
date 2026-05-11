import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { Box, Grid, GridItem } from "@chakra-ui/react";
import { useContent } from "@/store/contentStore";
import { RevealText } from "@/components/RevealText";

export function TrophiesSection() {
  const { trophies } = useContent();

  return (
    <Box
      as="section"
      position="relative"
      bg="var(--club)"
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
        {/* Header */}
        <Grid templateColumns={{ base: "1fr", md: "repeat(12, 1fr)" }} gap={8}>
          <GridItem colSpan={{ base: 1, md: 3 }}>
            <Box
              as="p"
              className="font-condensed"
              fontSize="xs"
              textTransform="uppercase"
              letterSpacing="0.4em"
              color="var(--paper-60)"
            >
              05 — Logros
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
              <RevealText>Vitrina</RevealText>{" "}
              <RevealText delay={0.15}>
                <Box as="span" fontStyle="italic" color="var(--flame)">
                  personal
                </Box>
                .
              </RevealText>
            </Box>
          </GridItem>
        </Grid>

        {/* Trophy cards */}
        <Grid
          mt={16}
          templateColumns={{ base: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }}
          gap="1px"
          bg="var(--paper-15)"
        >
          {trophies.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.06, duration: 0.6, ease: "easeOut" }}
              whileHover={{ y: -4 }}
            >
              <Box
                className="trophy-card"
                position="relative"
                display="flex"
                flexDirection="column"
                justifyContent="space-between"
                gap={6}
                bg="var(--club)"
                p={{ base: 8, md: 10 }}
                h="100%"
              >
                {/* Top row: icon + type */}
                <Box display="flex" alignItems="flex-start" justifyContent="space-between">
                  <Trophy size={32} color="var(--flame)" strokeWidth={1.5} />
                  <Box
                    as="span"
                    className="font-condensed"
                    fontSize="10px"
                    textTransform="uppercase"
                    letterSpacing="0.3em"
                    color="var(--paper-60)"
                  >
                    {t.type}
                  </Box>
                </Box>

                {/* Title + club */}
                <Box>
                  <Box
                    as="h3"
                    className="font-display"
                    fontSize={{ base: "2xl", md: "3xl" }}
                    fontWeight={900}
                    lineHeight="1.25"
                  >
                    {t.title}
                  </Box>
                  <Box as="p" mt={2} fontSize="sm" color="var(--paper-70)">
                    {t.club}
                  </Box>
                </Box>

                {/* Year + flame line */}
                <Box display="flex" alignItems="flex-end" justifyContent="space-between">
                  <Box
                    as="span"
                    className="trophy-year font-display"
                    fontSize={{ base: "5xl", md: "6xl" }}
                    fontWeight={900}
                  >
                    {t.year}
                  </Box>
                  <Box className="trophy-line" />
                </Box>
              </Box>
            </motion.div>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}
