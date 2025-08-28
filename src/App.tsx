// import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
// import LayoutWrapper from "./components/LayoutWrapper";
// import Home from "./pages/Home";
// import Members from "./pages/Members";
// // import Reports from "./pages/Reports";
// import NRBReport from "./pages/NRBReport";
// import Settlement from "./pages/Settlement";
import TransactionReport from "./pages/TransactionReport";

function App() {
  return (
    <TransactionReport />
    // <Router>
    //   <LayoutWrapper>
    //     <Routes>
    //       <Route path="/" element={<Home />} />
    //       <Route path="/reports/transaction" element={<TransactionReport />} />
    //       <Route path="/reports/nrb" element={<NRBReport />} />
    //       <Route path="/members" element={<Members />} />
    //       <Route path="/settlement" element={<Settlement />} />
    //     </Routes>
    //   </LayoutWrapper>
    // </Router>
  );
}

export default App;
