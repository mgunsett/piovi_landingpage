import { motion } from "framer-motion";
import { Box, Grid, GridItem } from "@chakra-ui/react";
import { useContent } from "@/store/contentStore";
import { RevealText } from "@/components/RevealText";

export function GallerySection() {
  const { gallery: galleryImages } = useContent();

  return (
    <Box
      as="section"
      position="relative"
      bg="var(--ink)"
      py={{ base: 24, md: 32 }}
      color="var(--paper)"
    >
      {/* Header */}
      <Box mx="auto" maxW="1400px" px={{ base: 6, md: 12 }}>
        <Grid templateColumns={{ base: "1fr", md: "repeat(12, 1fr)" }} gap={8}>
          <GridItem colSpan={{ base: 1, md: 3 }}>
            <Box
              as="p"
              className="font-condensed"
              fontSize="xs"
              textTransform="uppercase"
              letterSpacing="0.4em"
              color="var(--paper-50)"
            >
              07 — Galería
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
              <RevealText>Detrás del</RevealText>{" "}
              <RevealText delay={0.15}>
                <Box as="span" fontStyle="italic" color="var(--flame)">
                  dorsal
                </Box>
                .
              </RevealText>
            </Box>
          </GridItem>
        </Grid>
      </Box>

      {/* Horizontal scroll strip */}
      <Box mt={14} overflowX="auto">
        <Box
          display="flex"
          w="max-content"
          gap={{ base: 4, md: 6 }}
          px={{ base: 6, md: 12 }}
        >
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.08, duration: 0.7, ease: "easeOut" }}
              style={{
                position: "relative",
                flexShrink: 0,
                overflow: "hidden",
                background: "var(--paper-5)",
                height: "60vh",
                width: i % 2 === 0 ? "40vh" : "80vh",
              }}
            >
              <Box
                as="img"
                src={img.src}
                alt={img.alt}
                loading="lazy"
                h="100%"
                w="100%"
                className="gallery-img obj-cover"
              />
              <Box
                position="absolute"
                bottom={4}
                left={4}
                className="font-condensed"
                fontSize="10px"
                textTransform="uppercase"
                letterSpacing="0.3em"
                color="var(--paper-70)"
              >
                0{i + 1} / 0{galleryImages.length}
              </Box>
            </motion.div>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
