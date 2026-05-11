import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  fonts: {
    display: '"Fraunces", "Times New Roman", serif',
    condensed: '"Anton", "Impact", sans-serif',
    body: '"Inter", system-ui, sans-serif',
    heading: '"Fraunces", "Times New Roman", serif',
    mono: '"Inter", system-ui, sans-serif',
  },
  radii: {
    none: "0",
    sm: "0.125rem",
    base: "0.25rem",
    md: "0.25rem",
    lg: "0.25rem",
    xl: "0.375rem",
    "2xl": "0.5rem",
    full: "9999px",
  },
  styles: {
    global: {
      "html": {
        scrollBehavior: "smooth",
      },
      "body": {
        bg: "var(--paper)",
        color: "var(--ink)",
        fontFamily: '"Inter", system-ui, sans-serif',
        WebkitFontSmoothing: "antialiased",
        MozOsxFontSmoothing: "grayscale",
      },
      "::selection": {
        bg: "var(--club)",
        color: "var(--paper)",
      },
      "*": {
        borderColor: "var(--border)",
        boxSizing: "border-box",
      },
    },
  },
  components: {
    Button: {
      baseStyle: {
        borderRadius: "0.25rem",
        fontWeight: "400",
        _focus: { boxShadow: "none" },
        _focusVisible: { boxShadow: "0 0 0 2px var(--flame)" },
      },
    },
    Input: {
      variants: {
        outline: {
          field: {
            borderRadius: "0.25rem",
            borderColor: "var(--paper-20)",
            bg: "transparent",
            color: "var(--paper)",
            _placeholder: { color: "var(--paper-50)" },
            _hover: { borderColor: "var(--paper-40)" },
            _focus: {
              borderColor: "var(--flame)",
              boxShadow: "none",
            },
            _invalid: { borderColor: "var(--flame)" },
          },
        },
      },
      defaultProps: { variant: "outline" },
    },
    Textarea: {
      variants: {
        outline: {
          borderRadius: "0.25rem",
          borderColor: "var(--paper-20)",
          bg: "transparent",
          color: "var(--paper)",
          _placeholder: { color: "var(--paper-50)" },
          _hover: { borderColor: "var(--paper-40)" },
          _focus: {
            borderColor: "var(--flame)",
            boxShadow: "none",
          },
        },
      },
      defaultProps: { variant: "outline" },
    },
    FormLabel: {
      baseStyle: {
        color: "var(--paper-70)",
        fontFamily: '"Anton", "Impact", sans-serif',
        fontSize: "0.75rem",
        textTransform: "uppercase",
        letterSpacing: "0.15em",
        mb: 1,
      },
    },
  },
});

export default theme;
