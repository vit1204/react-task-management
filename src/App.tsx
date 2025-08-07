import { Route, Routes } from "react-router";
import BackLogPage from "./pages/BackLogPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<BackLogPage />} />
    </Routes>
  );
}

export default App;
