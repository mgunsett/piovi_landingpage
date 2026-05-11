import { useState } from "react";
import { motion } from "framer-motion";
import { Instagram, Twitter, Music2, Send } from "lucide-react";
import {
  Box,
  Grid,
  GridItem,
  Flex,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Button,
} from "@chakra-ui/react";
import { useContent } from "@/store/contentStore";
import { toast } from "sonner";

export function ContactFooter() {
  const { player, social } = useContent();
  const [sending, setSending] = useState(false);

  const socials = [
    { Icon: Instagram, label: "Instagram", href: social.instagram },
    { Icon: Twitter,   label: "X / Twitter", href: social.twitter },
    { Icon: Music2,    label: "TikTok",   href: social.tiktok },
  ];

  function onSubmit(e) {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      toast.success("Mensaje enviado", {
        description: "El equipo de prensa se pondrá en contacto.",
      });
      e.target.reset();
      setSending(false);
    }, 800);
  }

  const inputStyles = {
    borderColor: "var(--paper-20)",
    bg: "transparent",
    color: "var(--paper)",
    borderRadius: "0.25rem",
    _placeholder: { color: "var(--paper-50)" },
    _hover: { borderColor: "var(--paper-40)" },
    _focus: { borderColor: "var(--flame)", boxShadow: "none" },
  };

  return (
    <Box
      as="footer"
      id="contacto"
      position="relative"
      bg="var(--ink)"
      px={{ base: 6, md: 12 }}
      py={{ base: 24, md: 32 }}
      color="var(--paper)"
    >
      <Box mx="auto" maxW="1400px">
        <Grid
          templateColumns={{ base: "1fr", md: "repeat(12, 1fr)" }}
          gap={16}
        >
          {/* Left: info + socials */}
          <GridItem colSpan={{ base: 1, md: 5 }}>
            <Box
              as="p"
              className="font-condensed"
              fontSize="xs"
              textTransform="uppercase"
              letterSpacing="0.4em"
              color="var(--paper-50)"
            >
              11 — Contacto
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
              ¿Prensa o{" "}
              <Box as="span" fontStyle="italic" color="var(--flame)">
                representación
              </Box>
              ?
            </Box>

            <Box
              as="p"
              mt={6}
              maxW="40ch"
              color="var(--paper-70)"
              fontFamily="var(--font-body)"
            >
              Para entrevistas, sponsors y management profesional, escribinos
              directamente. Respondemos en menos de 48 hs.
            </Box>

            {/* Social icons */}
            <Flex mt={10} gap={3}>
              {socials.map(({ Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, backgroundColor: "var(--flame)" }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "3rem",
                    height: "3rem",
                    border: "1px solid var(--paper-20)",
                    color: "var(--paper)",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  aria-label={label}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </Flex>
          </GridItem>

          {/* Right: form */}
          <GridItem colSpan={{ base: 1, md: 7 }}>
            <Box as="form" onSubmit={onSubmit}>
              <Grid
                templateColumns={{ base: "1fr", sm: "repeat(2, 1fr)" }}
                gap={5}
                mb={5}
              >
                <FormControl isRequired>
                  <FormLabel
                    className="font-condensed"
                    fontSize="xs"
                    textTransform="uppercase"
                    letterSpacing="0.15em"
                    color="var(--paper-70)"
                    mb={2}
                  >
                    Nombre
                  </FormLabel>
                  <Input name="name" sx={inputStyles} />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel
                    className="font-condensed"
                    fontSize="xs"
                    textTransform="uppercase"
                    letterSpacing="0.15em"
                    color="var(--paper-70)"
                    mb={2}
                  >
                    Email
                  </FormLabel>
                  <Input name="email" type="email" sx={inputStyles} />
                </FormControl>
              </Grid>

              <FormControl isRequired mb={5}>
                <FormLabel
                  className="font-condensed"
                  fontSize="xs"
                  textTransform="uppercase"
                  letterSpacing="0.15em"
                  color="var(--paper-70)"
                  mb={2}
                >
                  Asunto
                </FormLabel>
                <Input name="subject" sx={inputStyles} />
              </FormControl>

              <FormControl isRequired mb={5}>
                <FormLabel
                  className="font-condensed"
                  fontSize="xs"
                  textTransform="uppercase"
                  letterSpacing="0.15em"
                  color="var(--paper-70)"
                  mb={2}
                >
                  Mensaje
                </FormLabel>
                <Textarea name="message" rows={5} sx={inputStyles} />
              </FormControl>

              <Button
                type="submit"
                isLoading={sending}
                loadingText="Enviando..."
                leftIcon={<Send size={16} />}
                bg="var(--flame)"
                color="var(--paper)"
                className="font-condensed"
                textTransform="uppercase"
                letterSpacing="0.1em"
                fontWeight={400}
                borderRadius="sm"
                px={8}
                py={6}
                w={{ base: "100%", sm: "auto" }}
                _hover={{ bg: "var(--flame-90)" }}
                _active={{ bg: "var(--flame-90)" }}
                _disabled={{ opacity: 0.7, cursor: "not-allowed" }}
              >
                Enviar mensaje
              </Button>
            </Box>
          </GridItem>
        </Grid>

        {/* Footer bar */}
        <Flex
          mt={24}
          flexDirection={{ base: "column", sm: "row" }}
          alignItems={{ base: "flex-start", sm: "center" }}
          justifyContent="space-between"
          gap={6}
          borderTop="1px solid"
          borderColor="var(--paper-10)"
          pt={10}
        >
          <Box
            as="p"
            className="font-condensed"
            fontSize="xs"
            textTransform="uppercase"
            letterSpacing="0.3em"
            color="var(--paper-50)"
          >
            © {new Date().getFullYear()} {player.fullName} · Todos los derechos reservados
          </Box>
          <Box
            as="p"
            className="font-condensed"
            fontSize="xs"
            textTransform="uppercase"
            letterSpacing="0.3em"
            color="var(--paper-50)"
          >
            Diseño editorial · Hecho con orgullo
          </Box>
        </Flex>
      </Box>
    </Box>
  );
}
