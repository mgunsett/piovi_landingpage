import React from "react";
import ReactDOM from "react-dom/client";
import { ChakraProvider } from "@chakra-ui/react";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "sonner";
import theme from "./theme/index.js";
import App from "./App.jsx";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ChakraProvider theme={theme}>
      <BrowserRouter>
        <App />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "var(--ink)",
              color: "var(--paper)",
              border: "none",
              fontFamily: "var(--font-condensed)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              fontSize: "0.75rem",
            },
          }}
        />
      </BrowserRouter>
    </ChakraProvider>
  </React.StrictMode>
);
