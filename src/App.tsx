import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import LayoutWrapper from "./components/LayoutWrapper";
import Home from "./pages/Home";
import Members from "./pages/Members";
import Reports from "./pages/Reports";
import Settlement from "./pages/Settlement";

function App() {
  return (
    <Router>
      <LayoutWrapper>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/members" element={<Members />} />
          <Route path="/settlement" element={<Settlement />} />
        </Routes>
      </LayoutWrapper>
    </Router>
  );
}

export default App;
