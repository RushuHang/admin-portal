"use client";

import { Link, useLocation } from "react-router-dom";

export default function CustomBreadcrumb() {
  const location = useLocation();
  const pathname = location.pathname; // e.g. "/reports/transaction"
  const segments = pathname.split("/").filter(Boolean); // ["reports", "transaction"]

  // Format segment names (capitalize, replace - with space)
  const formatSegment = (segment: string) =>
    segment
      .split("-")
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join(" ");

  return (
    <nav className="flex flex-wrap items-center gap-1 text-white">
      {/* Home */}
      <Link to="/" className="hover:underline flex items-center">
        <i className="pi pi-home mr-1"></i>Home
      </Link>

      {segments.map((segment, index) => {
        const url = "/" + segments.slice(0, index + 1).join("/");
        return (
          <span key={index} className="flex items-center gap-1">
            {/* Separator */}
            <span className="text-white">/</span>

            {/* Link */}
            <Link
              to={url}
              className="truncate max-w-[150px] hover:underline"
              title={formatSegment(segment)}
            >
              {formatSegment(segment)}
            </Link>
          </span>
        );
      })}
    </nav>
  );
}
