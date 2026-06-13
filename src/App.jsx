import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "./Home";

import SchemesPage from "./pages/SchemesPage";

import PanchayatPortal from "./pages/PanchayatPortal";

export default function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/schemes"
          element={<SchemesPage />}
        />

        <Route
          path="/panchayat"
          element={<PanchayatPortal />}
        />

      </Routes>

    </BrowserRouter>
  );
}