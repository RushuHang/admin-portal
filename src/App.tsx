import { lazy, Suspense } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Loader from "./components/Loader";
import LayoutWrapper from "./layout/LayoutWrapper";

// Lazy-loaded pages
const Home = lazy(() => import("./pages/Home"));
const TransactionReport = lazy(() => import("./pages/TransactionReport"));
const TransactionViewDetail = lazy(
  () => import("./pages/TransactionViewDetail")
);
const BankDetail = lazy(() => import("./pages/BankDetail"));
const BankViewDetail = lazy(() => import("./pages/BankViewDetail"));
const ChargeProfile = lazy(() => import("./pages/ChargeProfile"));
const ChargeViewDetail = lazy(() => import("./pages/ChargeViewDetail"));
const MemberList = lazy(() => import("./pages/MemberList"));
const Session = lazy(() => import("./pages/Session"));

// Optional: Spinner loader component
function PageLoader() {
  return <Loader />;
}

function App() {
  return (
    <Router>
      <LayoutWrapper>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/reports/transaction"
              element={<TransactionReport />}
            />
            <Route
              path="/transactions/:transactionId"
              element={<TransactionViewDetail />}
            />
            <Route path="/config/bank-detail" element={<BankDetail />} />
            <Route path="/banks/:bankCode" element={<BankViewDetail />} />
            <Route path="/config/charge-profile" element={<ChargeProfile />} />
            <Route path="/charge/:chargeCode" element={<ChargeViewDetail />} />
            <Route path="/members/member-list" element={<MemberList />} />
            <Route path="/settlement/session" element={<Session />} />
          </Routes>
        </Suspense>
      </LayoutWrapper>
    </Router>
  );
}
