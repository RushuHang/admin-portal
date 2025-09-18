import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import LayoutWrapper from "./layout/LayoutWrapper";
import BankDetail from "./pages/BankDetail";
import BankViewDetail from "./pages/BankViewDetail";
import ChargeProfile from "./pages/ChargeProfile";
import ChargeViewDetail from "./pages/ChargeViewDetail";
import Home from "./pages/Home";
import MemberList from "./pages/MemberList";
import Session from "./pages/Session";
import TransactionReport from "./pages/TransactionReport";
import TransactionViewDetail from "./pages/TransactionViewDetail";

function App() {
  return (
    <Router>
      <LayoutWrapper>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/reports/transaction" element={<TransactionReport />} />
          <Route path="/transactions/:transactionId" element={<TransactionViewDetail />} />
          <Route path="/config/bank-detail" element={<BankDetail />} />
          <Route path="/banks/:bankCode" element={<BankViewDetail />} />
          <Route path="/config/charge-profile" element={<ChargeProfile/>}/>
          <Route path="/charge/:chargeCode" element={<ChargeViewDetail/>}/>
          <Route path="/members/member-list" element={<MemberList/>}/>
          <Route path="/settlement/session" element={<Session/>}/>
          {/* <Route path="members/:memberCode" element={<MemberTransactions/>}/> */}
        </Routes>
      </LayoutWrapper>
    </Router>
  );
}

export default App;
