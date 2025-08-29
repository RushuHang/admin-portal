import { Button } from "primereact/button";
import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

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
      { label: "NRB Report", url: "/reports/nrb" },
      { label: "Account Validation", url: "/reports/validation" },
    ],
  },
  {
    label: "Configuration",
    icon: "pi pi-cog",
    children: [
      { label: "Bank Detail", url: "/config/bank" },
      { label: "Change Profile", url: "/config/profile" },
      { label: "Transaction Type", url: "/config/transaction" },
    ],
  },
  {
    label: "Members",
    icon: "pi pi-users",
    children: [{ label: "Member List", url: "/members/list" }, { label: "Member Settings", url: "/members/settings" }],
  },
  {
    label: "Settlement",
    icon: "pi pi-dollar",
    children: [
      { label: "Session", url: "/settlement/session" },
      { label: "NRB Settlement", url: "/settlement/nrb" },
    ],
  },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [openParent, setOpenParent] = useState<string | null>(null); // only one parent open
  const [openMenus, setOpenMenus] = useState<string[]>([]); // for nested children
  const location = useLocation();

  // toggle parent - only allow one open
  const toggleParent = (label: string) => {
    setOpenParent((prev) => (prev === label ? null : label));
  };

  const toggleMenu = (label: string) => {
    setOpenMenus((prev) =>
      prev.includes(label) ? prev.filter((m) => m !== label) : [...prev, label]
    );
  };

  // check if submenu or any of its children match current location
  const isSubMenuActive = (items?: SubMenuItem[]): boolean => {
    if (!items) return false;
    return items.some(
      (item) =>
        (item.url && location.pathname.startsWith(item.url)) ||
        isSubMenuActive(item.children)
    );
  };

  const renderSubMenu = (items: SubMenuItem[], level = 1) => {
    return (
      <div
        className={`ml-${level * 4} mt-1 space-y-1 border-l pl-3 border-primary-blue`}
      >
        {items.map((child) => {
          const isOpen = openMenus.includes(child.label);
          const isActive =
            (child.url && location.pathname.startsWith(child.url)) ||
            isSubMenuActive(child.children);

          return (
            <div key={child.label}>
              {child.url ? (
                <NavLink
                  to={child.url}
                  className={({ isActive: navActive }) =>
                    `block py-1.5 px-2 text-sm rounded-md ${navActive || isActive
                      ? "text-primary-blue font-semibold"
                      : "text-gray-700 hover:bg-gray-300 transition"
                    }`
                  }
                >
                  {child.label}
                </NavLink>
              ) : (
                <button
                  onClick={() => child.children && toggleMenu(child.label)}
                  className={`flex items-center justify-between w-full py-1.5 px-2 text-sm rounded-md ${isActive
                    ? "text-primary-blue font-semibold bg-blue"
                    : "text-gray-700 hover:bg-blue transition"
                    }`}
                >
                  <span>{child.label}</span>
                  {child.children && (
                    <i
                      className={`pi pi-chevron-${isOpen ? "down" : "right"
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
      className={`${collapsed ? "w-16" : "w-64"
        } sticky top-0 bg-primary-white border-r border-gray-200 p-3 flex flex-col transition-all duration-300`}
    >
      {/* Collapse Button */}
      <div
        className={`flex ${collapsed ? "flex-col items-center gap-2" : "flex-row justify-between items-center"
          } mb-4`}
      >
        {/* Logo */}
        <img
          src="/sct-logo.png"
          alt="logo"
          className="w-12 h-12 object-contain"
        />

        {/* Collapse Button */}
        <Button
          icon="pi pi-bars"
          className="p-button-text"
          onClick={() => setCollapsed((prev) => !prev)}
        />
      </div>


      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => {
          const isOpen = openParent === item.label;
          const isActive = isSubMenuActive(item.children);

          return (
            <div key={item.label}>
              <button
                onClick={() => toggleParent(item.label)}
                className={`flex items-center justify-between mt-1 w-full py-1 px-2 rounded-md transition ${collapsed ? "justify-center" : ""
                  } ${isActive
                    ? "bg-blue text-primary-blue font-semibold"
                    : "hover:bg-gray-300 text-gray-700"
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
                    className={`pi pi-chevron-${isOpen ? "down" : "right"
                      } text-gray-500 text-xs`}
                  />
                )}
              </button>

              {!collapsed && (
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
                >
                  {item.children && renderSubMenu(item.children, 1)}
                </div>
              )}

            </div>
          );
        })}
      </nav>
    </aside>
  );
}
