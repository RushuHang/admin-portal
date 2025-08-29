import { Button } from "primereact/button";
import { useState } from "react";
import { NavLink } from "react-router-dom";

type SubMenuItem = {
  label: string;
  url?: string;
  children?: SubMenuItem[];
};

type MenuItem = {
  label: string;
  icon?: string;
  children?: SubMenuItem[];
};

const menuItems: MenuItem[] = [
  {
    label: "Reports",
    icon: "pi pi-file",
    children: [
      { label: "Transaction Report", url: "/reports/transaction" },
      { label: "NRB Report", url: "reports/nrb" },
      { label: "Account Validation", url: "reports/validation" },
    ],
  },
  {
    label: "Configuration",
    icon: "pi pi-cog",
    children: [
      { label: "Bank Detail", url: "/config/bank" },
      {
        label: "Colors",
        children: [{ label: "Primary" }, { label: "Secondary" }],
      },
      { label: "Change Profile", url: "/config/profile" },
      { label: "Transaction Type", url: "/config/transaction" },
    ],
  },
  {
    label: "Members",
    icon: "pi pi-users",
    children: [{ label: "Member List" }, { label: "Member Settings" }],
  },
  {
    label: "Settlement",
    icon: "pi pi-dollar",
    children: [
      { label: "Session", url: "/settlement/session" },
      { label: "NRB Settlement" },
    ],
  },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [openMenus, setOpenMenus] = useState<string[]>([]);

  const toggleMenu = (label: string) => {
    setOpenMenus((prev) =>
      prev.includes(label) ? prev.filter((m) => m !== label) : [...prev, label]
    );
  };

  const renderSubMenu = (items: SubMenuItem[], level = 1) => {
    return (
      <div
        className={`ml-${
          level * 4
        } mt-1 space-y-1 border-l pl-3 border-primary-blue`}
      >
        {items.map((child) => {
          const isOpen = openMenus.includes(child.label);

          return (
            <div key={child.label}>
              {child.url ? (
                <NavLink
                  to={child.url}
                  className={({ isActive }) =>
                    `block py-1.5 px-2 text-sm ${
                      isActive
                        ? "text-blue-600 font-semibold"
                        : "text-gray-700 hover:bg-blue-200 transition"
                    }`
                  }
                >
                  {child.label}
                </NavLink>
              ) : (
                <button
                  onClick={() => child.children && toggleMenu(child.label)}
                  className="flex items-center justify-between w-full py-1.5 px-2 text-sm text-gray-700 hover:bg-blue-200 transition"
                >
                  <span>{child.label}</span>
                  {child.children && (
                    <i
                      className={`pi pi-chevron-${
                        isOpen ? "down" : "right"
                      } text-gray-500 text-xs`}
                    />
                  )}
                </button>
              )}

              {isOpen &&
                child.children &&
                renderSubMenu(child.children, level + 1)}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <aside
      className={`${
        collapsed ? "w-16" : "w-64"
      }  sticky top-0 bg-gray-200 border-r border-gray-200 p-3 flex flex-col transition-all duration-300`}
    >
      {/* Collapse Button */}
      <div className="flex justify-between items-center mb-4">
        {!collapsed && (
          <img src="/sct-logo.png" alt="logo" width={64} className="ml-4" />
        )}
        <Button
          icon="pi pi-bars"
          className="p-button-text"
          onClick={() => setCollapsed((prev) => !prev)}
        />
      </div>

      {/* Navigation (scrollable area) */}
      <nav className="flex-1 overflow-y-auto p-2 custom-scrollbar">
        {menuItems.map((item) => {
          const isOpen = openMenus.includes(item.label);

          return (
            <div key={item.label}>
              <button
                onClick={() => toggleMenu(item.label)}
                className={`flex items-center justify-between w-full py-2 px-2 rounded-md hover:bg-blue-200 transition ${
                  collapsed ? "justify-center" : ""
                }`}
              >
                <div className="flex items-center gap-2">
                  {item.icon && <i className={`${item.icon} text-gray-600`} />}
                  {!collapsed && (
                    <span className="font-medium">{item.label}</span>
                  )}
                </div>
                {!collapsed && item.children && item.children.length > 0 && (
                  <i
                    className={`pi pi-chevron-${
                      isOpen ? "down" : "right"
                    } text-gray-500 text-xs`}
                  />
                )}
              </button>

              {!collapsed &&
                isOpen &&
                item.children &&
                item.children.length > 0 &&
                renderSubMenu(item.children, 1)}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
