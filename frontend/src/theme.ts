import { extendTheme, type ThemeConfig } from "@chakra-ui/react";

// Configuración del tema (modo claro/oscuro)
const config: ThemeConfig = {
  initialColorMode: "light",
  useSystemColorMode: false,
};

// Puedes personalizar colores, fuentes, etc.
const theme = extendTheme({ config });

export default theme;