import type { ReactNode } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

interface LayoutWrapperProps {
  children: ReactNode;
}

export default function LayoutWrapper({ children }: LayoutWrapperProps) {
  return (
    <div className="h-screen w-screen flex flex-col ">
      <div className="flex flex-1 overflow-hidden">
        <aside className="sticky top-0 h-screen border-r border-gray-200 bg-primary-white">
          <Sidebar />
        </aside>

        <div className="flex flex-col flex-1 min-w-0">
          <div className="sticky top-0 z-20">
            <Navbar />
          </div>
          <main className="flex-1 overflow-y-auto p-4 bg-light-blue">
            {children}
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
}
