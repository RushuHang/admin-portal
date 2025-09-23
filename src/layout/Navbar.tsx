import { OverlayPanel } from "primereact/overlaypanel";
import { useRef } from "react";
import CustomBreadcrumb from "../components/CustomBreadcrumb";

export default function Navbar() {
  const op = useRef<OverlayPanel>(null);

  return (
    <nav className="w-full bg-secondary border-b border-gray-200 p-3 flex items-center justify-between">
      {/* Left: Breadcrumb */}
      <CustomBreadcrumb />

      {/* Right:Searchbar*/}
      <div className="flex gap-4 items-center">
        <div className="relative w-64">
          <i className="pi pi-search absolute inset-y-0 left-0 flex items-center pl-3 pt-2 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-10 pr- 3 py-1 border border-gray-300 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div className="relative">
          <button
            type="button"
            onClick={(e) => op.current?.toggle(e)}
            className="border rounded-full p-1 text-xl flex items-center justify-center bg-gray-100 transition"
            aria-label="user-menu"
          >
            <i className="pi pi-user text-[1.5rem]"></i>
          </button>

          <OverlayPanel ref={op} showCloseIcon={false} dismissable className="p-0 mt-3">
            <div className="w-48 bg-white border border-gray-200 rounded-md shadow-lg">
              <div className="px-4 py-3 border-b border-gray-100">
                <p className="font-semibold text-gray-700">Admin</p>
                <p className="text-gray-500 text-sm">admin@admin.com</p>
              </div>
              <ul className="py-1">
                <li>
                  <button className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">
                    Profile
                  </button>
                </li>
                <li>
                  <button className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          </OverlayPanel>
        </div>
      </div>
    </nav>
  );
}
