import { Box, Grid, GridItem } from "@chakra-ui/react";
import { useContent } from "@/store/contentStore";
import { RevealText } from "@/components/RevealText";

export function BioSection() {
  const { player } = useContent();
  const facts = [
    { label: "Nacimiento",       value: player.birthDate },
    { label: "Lugar",            value: player.birthPlace },
    { label: "Nacionalidad",     value: player.nationality },
    { label: "Altura",           value: `${player.height} cm` },
    { label: "Peso",             value: `${player.weight} kg` },
    { label: "Pie hábil",        value: player.preferredFoot },
    { label: "Posición",         value: player.position },
    { label: "Valor de mercado", value: player.marketValue },
  ];

  return (
    <Box
      as="section"
      id="bio"
      position="relative"
      bg="var(--paper)"
      px={{ base: 6, md: 12 }}
      py={{ base: 24, md: 32 }}
      color="var(--ink)"
    >
      <Grid
        mx="auto"
        maxW="1400px"
        templateColumns={{ base: "1fr", md: "repeat(12, 1fr)" }}
        gap={12}
      >
        {/* Section label */}
        <GridItem colSpan={{ base: 1, md: 3 }}>
          <Box
            as="p"
            className="font-condensed"
            fontSize="xs"
            textTransform="uppercase"
            letterSpacing="0.4em"
            color="var(--newsprint)"
          >
            02 — Ficha técnica
          </Box>
          <Box mt={4} h="1px" w={20} bg="var(--flame)" />
        </GridItem>

        {/* Headline + bio */}
        <GridItem colSpan={{ base: 1, md: 9 }}>
          <Box
            as="h2"
            className="font-display"
            fontSize={{ base: "4xl", sm: "6xl", md: "7xl" }}
            fontWeight={900}
            lineHeight="0.95"
          >
            <RevealText>El defensor que</RevealText>{" "}
            <RevealText delay={0.15}>
              <Box as="span" fontStyle="italic" color="var(--club)">
                no especula
              </Box>
              .
            </RevealText>
          </Box>

          <Box
            as="p"
            mt={8}
            maxW="60ch"
            fontFamily="var(--font-body)"
            fontSize={{ base: "lg", md: "xl" }}
            lineHeight="1.625"
            color="var(--ink-75)"
          >
            {player.bio}
          </Box>
        </GridItem>

        {/* Facts grid */}
        <GridItem colSpan={{ base: 1, md: 12 }}>
          <Grid
            templateColumns={{
              base: "repeat(2, 1fr)",
              sm: "repeat(3, 1fr)",
              lg: "repeat(4, 1fr)",
            }}
            gap={{ base: "2.5rem 2rem" }}
            borderTop="1px solid"
            borderColor="var(--ink-15)"
            pt={12}
          >
            {facts.map((f) => (
              <Box
                key={f.label}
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
                  {f.label}
                </Box>
                <Box
                  as="p"
                  mt={2}
                  className="font-display"
                  fontSize={{ base: "xl", md: "2xl" }}
                  color="var(--ink)"
                >
                  {f.value}
                </Box>
              </Box>
            ))}
          </Grid>
        </GridItem>
      </Grid>
    </Box>
  );
}
