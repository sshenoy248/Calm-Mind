import { createRoot } from "react-dom/client";
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import App from "./App";
import Journal from "./pages/Journal";
import Meditation from "./pages/Meditation";
import Privacy from "./pages/Privacy";
import { JournalsProvider } from "./state/useJournals";
import "./index.css";

// eslint-disable-next-line react-refresh/only-export-components
function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<App />}>
          <Route path="/" element={<Journal />} />
          <Route path="/meditation" element={<Meditation />} />
          <Route path="/privacy" element={<Privacy />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

createRoot(document.getElementById("root")!).render(
  <JournalsProvider>
    <HashRouter>
      <AnimatedRoutes />
    </HashRouter>
  </JournalsProvider>
);
