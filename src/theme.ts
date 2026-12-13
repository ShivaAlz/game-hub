import { extendTheme, ThemeConfig } from "@chakra-ui/react";

const config: ThemeConfig = {
  initialColorMode: "dark",
};

const theme = extendTheme({
  config,
  colors: {
    // slightly purple-tinted grays for the dark mode background and cards
    gray: {
      50: "#f9f9fb",
      100: "#ececf1",
      200: "#d4d3de",
      300: "#b3b1c4",
      400: "#8b88a3",
      500: "#6b6884",
      600: "#4c4a63",
      700: "#2e2c42",
      800: "#1d1b2e",
      900: "#121020",
    },
  },
  fonts: {
    heading: `'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif`,
    body: `'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif`,
  },
});

export default theme;
