import PerformanceConsent from "./components/ui/PerformanceConsent";
import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { PortfolioProvider } from "./context/PortfolioContext";
import { ThemeProvider } from "./context/ThemeContext";
import GlobalLoader from "./components/ui/GlobalLoader";
import PageTransition from "./components/ui/PageTransition";

const NotFound = lazy(() => import("./Pages/NotFound"));
const Home = lazy(() => import("./Pages/Home"));
const About = lazy(() => import("./Pages/About"));
const Projects = lazy(() => import("./Pages/Projects"));
const Services = lazy(() => import("./Pages/Services"));
const Contact = lazy(() => import("./Pages/Contact"));
const Review = lazy(() => import("./Pages/Review"));

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <Home />
            </PageTransition>
          }
        />
        <Route
          path="/about"
          element={
            <PageTransition>
              <About />
            </PageTransition>
          }
        />
        <Route
          path="/projects"
          element={
            <PageTransition>
              <Projects />
            </PageTransition>
          }
        />
        <Route
          path="/services"
          element={
            <PageTransition>
              <Services />
            </PageTransition>
          }
        />
        <Route
          path="/contact"
          element={
            <PageTransition>
              <Contact />
            </PageTransition>
          }
        />
        <Route
          path="/review"
          element={
            <PageTransition>
              <Review />
            </PageTransition>
          }
        />
        <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

function App({ initialContent }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <PortfolioProvider initialContent={initialContent}>
          <Suspense fallback={<GlobalLoader />}>
            <AnimatedRoutes />
          </Suspense>
          <PerformanceConsent />
        </PortfolioProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
