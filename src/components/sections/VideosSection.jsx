import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";
import { Box, Grid, GridItem } from "@chakra-ui/react";
import { useContent } from "@/store/contentStore";
import { RevealText } from "@/components/RevealText";

function VideoCard({ v, onOpen }) {
  const ref = useRef(null);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (hover) {
      el.currentTime = 0;
      el.play().catch(() => undefined);
      const id = setTimeout(() => {
        if (!el.paused) el.pause();
      }, 6000);
      return () => clearTimeout(id);
    } else {
      el.pause();
      el.currentTime = 0;
    }
  }, [hover]);

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(v)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      whileHover={{ y: -4 }}
      className="video-card"
      style={{
        position: "relative",
        aspectRatio: "4/5",
        overflow: "hidden",
        background: "var(--ink)",
        textAlign: "left",
        border: "none",
        padding: 0,
        cursor: "pointer",
        display: "block",
        width: "100%",
      }}
      aria-label={`Reproducir ${v.title}`}
    >
      {/* Poster */}
      <Box
        as="img"
        src={v.poster}
        alt=""
        loading="lazy"
        className={`obj-cover video-poster${hover ? " opacity-zero" : ""}`}
        position="absolute"
        top={0}
        bottom={0}
        left={0}
        right={0}
        w="100%"
        h="100%"
        sx={{
          opacity: hover ? 0 : 0.9,
          transition: "opacity 0.5s ease",
          transform: hover ? "scale(1.05)" : "scale(1)",
        }}
      />

      {/* Video preview */}
      <Box
        ref={ref}
        as="video"
        src={v.src}
        muted
        playsInline
        loop
        preload="metadata"
        position="absolute"
        top={0}
        bottom={0}
        left={0}
        right={0}
        w="100%"
        h="100%"
        className="obj-cover"
        sx={{
          opacity: hover ? 1 : 0,
          transition: "opacity 0.5s ease",
        }}
      />

      {/* Gradient overlay */}
      <Box
        position="absolute"
        top={0}
        bottom={0}
        left={0}
        right={0}
        sx={{
          background:
            "linear-gradient(to top, var(--ink) 0%, oklch(0.13 0.005 250 / 0.3) 50%, transparent 100%)",
        }}
      />

      {/* Tags */}
      <Box
        position="absolute"
        left={4}
        top={4}
        display="flex"
        alignItems="center"
        gap={2}
      >
        <Box
          as="span"
          bg="var(--flame)"
          px={2}
          py={1}
          className="font-condensed"
          fontSize="10px"
          textTransform="uppercase"
          letterSpacing="0.1em"
          color="var(--paper)"
        >
          {v.category}
        </Box>
        <Box
          as="span"
          bg="var(--paper-15)"
          px={2}
          py={1}
          className="font-condensed"
          fontSize="10px"
          textTransform="uppercase"
          letterSpacing="0.1em"
          color="var(--paper)"
          sx={{ backdropFilter: "blur(4px)" }}
        >
          {v.duration}
        </Box>
      </Box>

      {/* Title */}
      <Box
        position="absolute"
        left={0}
        right={0}
        bottom={0}
        p={5}
        color="var(--paper)"
      >
        <Box
          as="h3"
          className="font-display"
          fontSize={{ base: "xl", md: "2xl" }}
          fontWeight={900}
          lineHeight="1.25"
        >
          {v.title}
        </Box>
        <Box
          as="span"
          mt={3}
          display="inline-flex"
          alignItems="center"
          gap={2}
          className="font-condensed"
          fontSize="xs"
          textTransform="uppercase"
          letterSpacing="0.1em"
          color="var(--paper-80)"
        >
          <Play size={12} fill="currentColor" /> Ver completo
        </Box>
      </Box>
    </motion.button>
  );
}

export function VideosSection() {
  const { videos } = useContent();
  const [active, setActive] = useState(null);

  return (
    <Box
      as="section"
      id="videos"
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
              06 — Videos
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
              <RevealText>Highlights</RevealText>{" "}
              <RevealText delay={0.15}>
                <Box as="span" fontStyle="italic" color="var(--club)">
                  en movimiento
                </Box>
                .
              </RevealText>
            </Box>
            <Box
              as="p"
              mt={6}
              maxW="55ch"
              color="var(--ink-70)"
              fontFamily="var(--font-body)"
            >
              Pasá el cursor sobre cada tarjeta para ver un fragmento. Click
              para reproducir el video completo.
            </Box>
          </GridItem>
        </Grid>

        {/* Video grid */}
        <Grid
          mt={14}
          templateColumns={{ base: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }}
          gap={4}
        >
          {videos.map((v) => (
            <VideoCard key={v.id} v={v} onOpen={setActive} />
          ))}
        </Grid>
      </Box>

      {/* Modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 60,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "var(--ink-95)",
              padding: "1rem",
            }}
          >
            <Box
              as="button"
              position="absolute"
              right={6}
              top={6}
              color="var(--paper)"
              bg="transparent"
              border="none"
              cursor="pointer"
              p={0}
              onClick={() => setActive(null)}
              aria-label="Cerrar video"
            >
              <X size={28} />
            </Box>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              style={{ position: "relative", width: "100%", maxWidth: "64rem" }}
            >
              <Box
                as="video"
                src={active.src}
                controls
                autoPlay
                w="100%"
                bg="black"
                playsInline
              />
              <Box
                mt={4}
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                color="var(--paper)"
              >
                <Box as="h3" className="font-display" fontSize="xl">
                  {active.title}
                </Box>
                <Box
                  as="span"
                  className="font-condensed"
                  fontSize="xs"
                  textTransform="uppercase"
                  letterSpacing="0.1em"
                  color="var(--paper-60)"
                >
                  {active.category} · {active.duration}
                </Box>
              </Box>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  );
}
