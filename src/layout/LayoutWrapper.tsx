import type { ReactNode } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

interface LayoutWrapperProps {
  children: ReactNode;
}

export default function LayoutWrapper({ children }: LayoutWrapperProps) {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden ">
      <div className="flex flex-1 overflow-y-auto">
        <Sidebar />

        <div className="flex flex-col flex-1 min-w-0">
          <div className="sticky top-0 z-20">
            <Navbar />
          </div>
          <main className="flex-1 p-4 bg-light-blue">{children}</main>
         
        </div>
      </div>
       <Footer />
    </div>
  );
}
