import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Box, Flex } from "@chakra-ui/react";
import { useContent } from "@/store/contentStore";

const links = [
  { to: "/",           label: "Inicio" },
  { to: "/trayectoria", label: "Trayectoria" },
  { to: "/videos",     label: "Videos" },
  { to: "/prensa",     label: "Prensa" },
  { to: "/contacto",   label: "Contacto" },
];

export function SiteHeader() {
  const { player } = useContent();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <Box as="header" position="fixed" left={0} right={0} top={0} zIndex={50}>
      <Flex
        mx="auto"
        maxW="1600px"
        alignItems="center"
        justifyContent="space-between"
        px={{ base: 6, md: 10 }}
        py={5}
      >
        {/* Logo */}
        <Link
          to="/"
          style={{
            fontFamily: "var(--font-condensed)",
            fontSize: "1.25rem",
            letterSpacing: "0.1em",
            color: "var(--foreground)",
            textDecoration: "none",
            mixBlendMode: "difference",
          }}
        >
          {player.shortName}
          <sup
            style={{
              marginLeft: "0.25rem",
              fontSize: "0.75rem",
              color: "var(--flame)",
            }}
          >
            ·{player.number}
          </sup>
        </Link>

        {/* Desktop nav */}
        <Box as="nav" display={{ base: "none", md: "flex" }} alignItems="center" gap={8}>
          {links.map((l) => {
            const active = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                style={{
                  fontFamily: "var(--font-condensed)",
                  fontSize: "0.875rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.18em",
                  mixBlendMode: "difference",
                  color: active ? "var(--flame)" : "var(--foreground)",
                  textDecoration: "none",
                  opacity: active ? 1 : 0.8,
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = "var(--flame)"; }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = active ? "var(--flame)" : "var(--foreground)";
                }}
              >
                {l.label}
              </Link>
            );
          })}
        </Box>

        {/* Mobile burger */}
        <Box
          as="button"
          display={{ base: "block", md: "none" }}
          color="var(--foreground)"
          sx={{ mixBlendMode: "difference" }}
          bg="transparent"
          border="none"
          cursor="pointer"
          p={0}
          aria-label="Menú"
          onClick={() => setOpen(true)}
        >
          <Menu size={24} />
        </Box>
      </Flex>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 50,
              display: "flex",
              flexDirection: "column",
              background: "var(--ink)",
              color: "var(--paper)",
            }}
          >
            <Flex justifyContent="flex-end" p={6}>
              <Box
                as="button"
                color="var(--paper)"
                bg="transparent"
                border="none"
                cursor="pointer"
                p={0}
                onClick={() => setOpen(false)}
                aria-label="Cerrar"
              >
                <X size={28} />
              </Box>
            </Flex>

            <Box
              as="nav"
              display="flex"
              flex={1}
              flexDirection="column"
              alignItems="flex-start"
              justifyContent="center"
              gap={6}
              px={10}
            >
              {links.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    to={l.to}
                    onClick={() => setOpen(false)}
                    style={{
                      fontFamily: "var(--font-condensed)",
                      fontSize: "3rem",
                      textTransform: "uppercase",
                      letterSpacing: "-0.02em",
                      color: "var(--paper)",
                      textDecoration: "none",
                    }}
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </Box>
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  );
}
