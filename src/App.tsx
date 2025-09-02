import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import LayoutWrapper from "./layout/LayoutWrapper";
import Home from "./pages/Home";
import Members from "./pages/Members";
// import Reports from "./pages/Reports";
import AccountValidation from "./pages/AccountValidation";
import BankDetail from "./pages/BankDetail";
import BankViewDetail from "./pages/BankViewDetail";
import NRBReport from "./pages/NRBReport";
import Settlement from "./pages/Settlement";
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
          <Route path="/reports/nrb" element={<NRBReport />} />
          <Route path="/reports/validation" element={<AccountValidation />} />
          <Route path="/members" element={<Members />} />
          <Route path="/settlement" element={<Settlement />} />
        </Routes>
      </LayoutWrapper>
    </Router>
  );
}

export default App;
