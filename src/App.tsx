import { Route, Routes } from "react-router";
import { lazy, Suspense } from "react";

// Lazy load pages
const BackLogPage = lazy(() => import("./pages/BackLogPage"));

function App() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-screen">
          Loading...
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<BackLogPage />} />
      </Routes>
    </Suspense>
  );
}

export default App;
