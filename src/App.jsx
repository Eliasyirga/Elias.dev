import React, { Suspense, lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { StreamLoader } from "./Components/common/Spinner";
import { ErrorBoundary } from "./Components/common/ErrorBoundary";

const HomePage = lazy(() => import("./pages/HomePage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const SkillsPage = lazy(() => import("./pages/SkillsPage"));
const ProjectDetailPage = lazy(() => import("./pages/ProjectDetailPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
    errorElement: <ErrorBoundary />,
  },
  {
    path: "/about",
    element: <AboutPage />,
    errorElement: <ErrorBoundary />,
  },
  {
    path: "/skills",
    element: <SkillsPage />,
    errorElement: <ErrorBoundary />,
  },
  {
    path: "/projects/:slug",
    element: <ProjectDetailPage />,
    errorElement: <ErrorBoundary />,
  },
  {
    path: "*",
    element: <NotFoundPage />,
    errorElement: <ErrorBoundary />,
  },
]);

function App() {
  return (
    <ThemeProvider>
      <Suspense fallback={<StreamLoader />}>
        <RouterProvider router={router} />
      </Suspense>
    </ThemeProvider>
  );
}

export default App;
