import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Box, Grid, GridItem } from "@chakra-ui/react";
import { useContent } from "@/store/contentStore";
import { RevealText } from "@/components/RevealText";

export function PressSection() {
  const { press } = useContent();

  return (
    <Box
      as="section"
      id="prensa"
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
              08 — Prensa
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
              <RevealText>Lo que dicen</RevealText>{" "}
              <RevealText delay={0.15}>
                <Box as="span" fontStyle="italic" color="var(--club)">
                  los medios
                </Box>
                .
              </RevealText>
            </Box>
          </GridItem>
        </Grid>

        {/* Press cards */}
        <Grid
          mt={14}
          templateColumns={{ base: "1fr", sm: "repeat(2, 1fr)" }}
          gap={4}
        >
          {press.map((p, i) => (
            <motion.a
              key={i}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.06, duration: 0.6 }}
              whileHover={{ rotate: -0.5, y: -3 }}
              className="press-card"
              style={{
                display: "block",
                position: "relative",
                border: "1px solid var(--ink-15)",
                background: "var(--bone)",
                padding: "2.5rem",
                textDecoration: "none",
                color: "inherit",
              }}
            >
              {/* Outlet + Date */}
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box
                  as="span"
                  className="font-condensed"
                  fontSize="xs"
                  textTransform="uppercase"
                  letterSpacing="0.3em"
                  color="var(--flame)"
                >
                  {p.outlet}
                </Box>
                <Box
                  as="span"
                  className="font-condensed"
                  fontSize="10px"
                  textTransform="uppercase"
                  letterSpacing="0.3em"
                  color="var(--newsprint)"
                >
                  {p.date}
                </Box>
              </Box>

              {/* Title */}
              <Box
                as="h3"
                mt={6}
                className="font-display"
                fontSize={{ base: "2xl", md: "3xl" }}
                fontWeight={900}
                lineHeight="1.25"
                color="var(--ink)"
              >
                {p.title}
              </Box>

              {/* Excerpt */}
              <Box
                as="p"
                mt={3}
                fontSize="sm"
                color="var(--ink-70)"
                fontFamily="var(--font-body)"
              >
                {p.excerpt}
              </Box>

              {/* CTA */}
              <Box
                as="span"
                mt={6}
                display="inline-flex"
                alignItems="center"
                gap={2}
                className="font-condensed"
                fontSize="xs"
                textTransform="uppercase"
                letterSpacing="0.1em"
                color="var(--ink)"
              >
                Leer nota{" "}
                <Box as="span" className="press-arrow">
                  <ArrowUpRight size={14} />
                </Box>
              </Box>
            </motion.a>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}
