import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { HelmetProvider } from "react-helmet-async";
import { Suspense, lazy } from "react";
import { ErrorBoundary } from "./components/vr/ErrorBoundary";
import Home from "./pages/vr/Home";

const Capabilities = lazy(() => import("./pages/vr/Capabilities"));
const About = lazy(() => import("./pages/vr/About"));
const Process = lazy(() => import("./pages/vr/Process"));
const Contact = lazy(() => import("./pages/vr/Contact"));
const StartBuild = lazy(() => import("./pages/vr/StartBuild"));
const IntelligentSystemsEngineering = lazy(() => import("./pages/vr/IntelligentSystemsEngineering"));
const AdminLogin = lazy(() => import("./pages/admin/AdminLogin"));
const AdminRequests = lazy(() => import("./pages/admin/AdminRequests"));
const NotFound = lazy(() => import("./pages/NotFound"));

const App = () => (
  <HelmetProvider>
    <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark" enableSystem={false}>
      <BrowserRouter>
        <ErrorBoundary>
          <Suspense fallback={<div className="min-h-screen bg-background" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/capabilities" element={<Capabilities />} />
              <Route path="/about" element={<About />} />
              <Route path="/industries" element={<Navigate to="/capabilities" replace />} />
              <Route path="/process" element={<Process />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/start-a-build" element={<StartBuild />} />
              <Route
                path="/resources/what-is-intelligent-systems-engineering"
                element={<IntelligentSystemsEngineering />}
              />
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<AdminRequests />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </BrowserRouter>
    </ThemeProvider>
  </HelmetProvider>
);

export default App;
