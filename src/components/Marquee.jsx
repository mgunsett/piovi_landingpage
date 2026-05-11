import { Box } from "@chakra-ui/react";

/**
 * Pure-CSS infinite marquee. Duplicates content for seamless loop.
 */
export function Marquee({ items, className, separator = "·" }) {
  const content = (
    <Box
      as="div"
      display="flex"
      flexShrink={0}
      alignItems="center"
      gap={10}
      px={5}
    >
      {items.map((item, i) => (
        <Box
          key={i}
          as="span"
          display="flex"
          alignItems="center"
          gap={10}
          whiteSpace="nowrap"
        >
          <span>{item}</span>
          <Box as="span" aria-hidden="true" color="var(--flame)">
            {separator}
          </Box>
        </Box>
      ))}
    </Box>
  );

  return (
    <Box overflow="hidden" className={className}>
      <div className="marquee-track">
        {content}
        {content}
      </div>
    </Box>
  );
}
