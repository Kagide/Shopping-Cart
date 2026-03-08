/**
 * main.jsx
 * Application entry point. Mounts React into the #root DOM node.
 */

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./styles/global.css";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Could not find #root element. Check index.html.");
}

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
