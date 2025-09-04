import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import LayoutWrapper from "./layout/LayoutWrapper";
import BankDetail from "./pages/BankDetail";
import BankViewDetail from "./pages/BankViewDetail";
import Home from "./pages/Home";
import TransactionDetail from "./pages/TransactionDetail";
import TransactionReport from "./pages/TransactionReport";

function App() {
  return (
    <Router>
      <LayoutWrapper>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/reports/transaction" element={<TransactionReport />} />
          <Route
            path="/reports/transaction/details"
            element={<TransactionDetail />}
          />
          <Route path="/config/bank-detail" element={<BankDetail />} />
          <Route path="/banks/:bankCode" element={<BankViewDetail />} />
        </Routes>
      </LayoutWrapper>
    </Router>
  );
}

export default App;
