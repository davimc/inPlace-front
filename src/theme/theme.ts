import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1E3A5F",
    },
    secondary: {
      main: "#2E7D32",
    },
    background: {
      default: "#F9FAFB",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#1F2933",
      secondary: "#6B7280",
    },
  },
  typography: {
    fontFamily: "Inter, Roboto, system-ui, sans-serif",
  },
  shape: {
    borderRadius: 8,
  },
});

export default theme;
