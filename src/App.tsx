import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LoadingProvider } from "./context/LoadingProvider";
import SharedLayout from "./components/layout/SharedLayout";
import HomePage from "./pages/HomePage";
import "./App.css";

const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
const ProjectDetailPage = lazy(() => import("./pages/ProjectDetailPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

const PageFallback = () => (
  <div className="page-shell section-container">
    <span className="ui-eyebrow">Loading view...</span>
  </div>
);

const App = () => {
  return (
    <BrowserRouter>
      <LoadingProvider>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route element={<SharedLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Suspense>
      </LoadingProvider>
    </BrowserRouter>
  );
};

export default App;
