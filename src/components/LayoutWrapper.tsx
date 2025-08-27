import type { ReactNode } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

interface LayoutWrapperProps {
  children: ReactNode;
}

export default function LayoutWrapper({ children }: LayoutWrapperProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar />

        {/* Right Column */}
        <div className="flex flex-col flex-1">
          <Navbar />

          {/* Main Content */}
          <main className="flex-1 p-4 bg-white overflow-y-auto">{children}</main>
        </div>
      </div>

      <Footer />
    </div>
  );
}
