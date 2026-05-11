import { Box } from "@chakra-ui/react";
import { Marquee } from "@/components/Marquee";
import { useContent } from "@/store/contentStore";

export function SponsorsSection() {
  const { sponsors } = useContent();

  return (
    <Box
      as="section"
      position="relative"
      borderTop="1px solid"
      borderBottom="1px solid"
      borderColor="var(--ink-15)"
      bg="var(--paper)"
      py={10}
      color="var(--ink)"
    >
      <Box
        as="p"
        mx="auto"
        mb={6}
        maxW="1400px"
        px={{ base: 6, md: 12 }}
        className="font-condensed"
        fontSize="xs"
        textTransform="uppercase"
        letterSpacing="0.4em"
        color="var(--newsprint)"
      >
        09 — Sponsors &amp; Marcas
      </Box>
      <Marquee
        items={sponsors}
        className="font-display"
        separator="✕"
        style={{ fontSize: "clamp(2rem, 5vw, 3.75rem)", fontWeight: 900 }}
      />
    </Box>
  );
}
