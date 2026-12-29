import "@fortawesome/fontawesome-free/css/all.min.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./firebase";
import App from "./App";
import "./index.css";
import "./design.css";
import "./surface.css";
import "./experience.css";
import "./product.css";
import "./journey.css";
import "./components/cityArt.css";
import "./account.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <App />
    </BrowserRouter>
  </StrictMode>,
);
