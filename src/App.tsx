import { lazy, Suspense } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Outlet,
} from "react-router-dom";
import Loader from "./components/Loader";
import LayoutWrapper from "./layout/LayoutWrapper";
import RequireAuth from "./routes/RequireAuth";

// existing lazy pages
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

// existing public pages
const LoginPage = lazy(() => import("./pages/loginPage/LoginPage2"));
const QRPage = lazy(() => import("./pages/loginPage/QR2page"));
const OTPPage = lazy(() => import("./pages/loginPage/OtpPage2"));

function PageLoader() {
  return <Loader />;
}

// Protected routes should render inside your app chrome
function ProtectedLayout() {
  return (
    <LayoutWrapper>
      <Outlet />
    </LayoutWrapper>
  );
}

export default function App() {
  return (
    <Router>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* PUBLIC (before token) */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/qr" element={<QRPage />} />
          <Route path="/otp" element={<OTPPage />} />

          {/* PROTECTED (after token) */}
          <Route element={<RequireAuth />}>
            <Route element={<ProtectedLayout />}>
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
              <Route
                path="/config/charge-profile"
                element={<ChargeProfile />}
              />
              <Route
                path="/charge/:chargeCode"
                element={<ChargeViewDetail />}
              />
              <Route path="/members/member-list" element={<MemberList />} />
              <Route path="/settlement/session" element={<Session />} />
            </Route>
          </Route>
        </Routes>
      </Suspense>
    </Router>
  );
}
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import LoginPage2 from "./pages/loginPage/LoginPage2";
// import QR2page from "./pages/loginPage/QR2page";
// import OtpPage2 from "./pages/loginPage/OtpPage2";

// export default function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/login" element={<LoginPage2 />} />

//         <Route path="/qr" element={<QR2page />} />
//         <Route path="/otp" element={<OtpPage2 />} />
//       </Routes>
//     </Router>
//   );
// }
