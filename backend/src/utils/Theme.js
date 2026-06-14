import { createTheme } from "@mui/material/styles";

export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#181818",
      paper: "#202020",
    },
    text: {
      primary: "#ffffff",
      secondary: "#aaaaaa",
    },
  },

  // 👇 your custom fields (for styled-components)
  bg: "#181818",
  bgLighter: "#202020",
  text: "#ffffff",
  textSoft: "#aaaaaa",
  soft: "#373737",
});

export const lightTheme = createTheme({
  palette: {
    mode: "light",
    background: {
      default: "#f6f8fb",
      paper: "#ffffff",
    },
    text: {
      primary: "#111827",
      secondary: "#64748b",
    },
  },

  // 👇 your custom fields (used in styled-components)
  bg: "#f6f8fb",
  bgLighter: "#ffffff",
  text: "#111827",
  textSoft: "#64748b",
  soft: "#dbe3ef",
});
