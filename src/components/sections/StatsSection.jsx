import { Box, Grid, GridItem } from "@chakra-ui/react";
import { useContent } from "@/store/contentStore";
import { StatCounter } from "@/components/StatCounter";
import { RevealText } from "@/components/RevealText";

export function StatsSection() {
  const { stats } = useContent();

  return (
    <Box
      as="section"
      position="relative"
      bg="var(--ink)"
      px={{ base: 6, md: 12 }}
      py={{ base: 24, md: 32 }}
      color="var(--paper)"
    >
      <Box mx="auto" maxW="1400px">
        {/* Header */}
        <Grid
          templateColumns={{ base: "1fr", md: "repeat(12, 1fr)" }}
          gap={8}
        >
          <GridItem colSpan={{ base: 1, md: 3 }}>
            <Box
              as="p"
              className="font-condensed"
              fontSize="xs"
              textTransform="uppercase"
              letterSpacing="0.4em"
              color="var(--paper-50)"
            >
              03 — Estadísticas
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
              <RevealText>Los números</RevealText>{" "}
              <RevealText delay={0.15}>
                <Box as="span" fontStyle="italic" color="var(--flame)">
                  no mienten
                </Box>
                .
              </RevealText>
            </Box>
            <Box
              as="p"
              mt={6}
              maxW="55ch"
              color="var(--paper-65)"
              fontFamily="var(--font-body)"
            >
              Temporada 2024/25 con Cruz Azul · Liga MX, copas nacionales y
              competencia internacional.
            </Box>
          </GridItem>
        </Grid>

        {/* Stats grid */}
        <Grid
          mt={16}
          templateColumns={{ base: "repeat(2, 1fr)", sm: "repeat(3, 1fr)" }}
          gap="1px"
          overflow="hidden"
          border="1px solid"
          borderColor="var(--paper-10)"
          bg="var(--paper-10)"
        >
          {stats.map((s) => (
            <Box
              key={s.label}
              className="stat-card"
              position="relative"
              display="flex"
              flexDirection="column"
              justifyContent="space-between"
              bg="var(--ink)"
              p={{ base: 6, md: 10 }}
            >
              <Box
                as="p"
                className="font-condensed"
                fontSize="10px"
                textTransform="uppercase"
                letterSpacing="0.3em"
                color="var(--paper-50)"
              >
                {s.label}
              </Box>
              <Box
                as="p"
                mt={10}
                className="font-display"
                fontSize={{ base: "6xl", md: "8xl" }}
                fontWeight={900}
                lineHeight={1}
              >
                <StatCounter value={s.value} suffix={s.suffix} />
              </Box>
              <Box className="flame-line" mt={6} />
            </Box>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}
