import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import FootballTactics from "./football-tactics";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <FootballTactics />
  </StrictMode>
);
