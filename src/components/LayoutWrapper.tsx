import type { ReactNode } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

interface LayoutWrapperProps {
  children: ReactNode;
}

export default function LayoutWrapper({ children }: LayoutWrapperProps) {
  return (
    <div className="min-h-screen flex flex-col overflow-y-auto ">
      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar />

        <div className="flex flex-col flex-1 max-h-screen">
          {/* Navbar (sticky top in right column) */}
          <div className="sticky top-0 z-20">
            <Navbar />
          </div>

          {/* Main Content (independent scrollable area) */}
          <main className="flex-1 p-4 bg-white overflow-y-auto">
            {children}
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
}
