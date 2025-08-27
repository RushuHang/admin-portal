import { useEffect, useRef, useState } from "react";

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);
    return (
        <nav className="w-full bg-white border-b border-gray-200 p-4 flex items-center justify-between sticky top-0">
            {/* Left: Title */}
            <h1 className="text-lg font-semibold">Dashboard</h1>

            {/* Right:Searchbar*/}
            <div className="flex gap-6 items-center">
                <div className="relative w-64">
                    <i className="pi pi-search absolute inset-y-0 left-0 flex items-center pl-3 pt-3 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>
                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setOpen(!open)}
                        className="border rounded-full p-2 text-xl flex items-center justify-center hover:bg-gray-100 transition"
                    >
                        <i className="pi pi-user" />
                    </button>

                    {open && (
                        <div className="absolute right-0 mt-5 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-50">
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
                    )}
                </div>
            </div>
        </nav>
    );
}
