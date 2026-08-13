import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./app/App";
import { HarborProvider } from "./context/HarborContext";
import "./styles/global.css";
createRoot(document.getElementById("root")!).render(<StrictMode>
    <BrowserRouter>
      <HarborProvider>
        <App />
      </HarborProvider>
    </BrowserRouter>
  </StrictMode>);
