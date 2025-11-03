import { Button } from "primereact/button";
import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

type SubMenuItem = {
  label: string;
  url?: string;
  children?: SubMenuItem[];
};

type MenuItem = {
  label: string;
  icon?: string;
  url?: string;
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
      { label: "Bank Detail", url: "/config/bank-detail" },
      { label: "Charge Profile", url: "/config/charge-profile" },
      { label: "Transaction Type", url: "/config/transaction" },
    ],
  },
  {
    label: "Members",
    icon: "pi pi-users",
    children: [{ label: "Member List", url: "/members/member-list" }],
  },
  {
    label: "Settlement",
    icon: "pi pi-dollar",
    children: [
      { label: "Session", url: "/settlement/session" },
      { label: "NRB Settlement", url: "/settlement/nrb" },
      { label: "Settlement Details", url: "/settlement/settlementdetails" },
    ],
  },
  {
    label: "Bank Statement",
    url: "/bank-statement",
    icon: "pi pi-building-columns",
  },
];

/* Collapsible container with smooth auto height */
function Collapsible({
  isOpen,
  children,
}: {
  isOpen: boolean;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState("0px");

  useEffect(() => {
    if (isOpen) {
      const scrollHeight = ref.current?.scrollHeight || 0;
      setHeight(scrollHeight + "px");
      const timeout = setTimeout(() => setHeight("auto"), 300);
      return () => clearTimeout(timeout);
    } else {
      const scrollHeight = ref.current?.scrollHeight || 0;
      setHeight(scrollHeight + "px");
      requestAnimationFrame(() => setHeight("0px"));
    }
  }, [isOpen]);

  return (
    <div
      ref={ref}
      style={{ maxHeight: height }}
      className="overflow-hidden transition-[max-height] duration-300 ease-in-out"
    >
      {children}
    </div>
  );
}

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [openParent, setOpenParent] = useState<string | null>(null);
  const [openMenus, setOpenMenus] = useState<string[]>([]);
  const location = useLocation();

  const toggleParent = (label: string) => {
    setOpenParent((prev) => (prev === label ? null : label));
  };

  const toggleMenu = (label: string) => {
    setOpenMenus((prev) =>
      prev.includes(label) ? prev.filter((m) => m !== label) : [...prev, label]
    );
  };

  const isSubMenuActive = (items?: SubMenuItem[]): boolean => {
    if (!items) return false;
    return items.some(
      (item) =>
        (item.url && location.pathname.startsWith(item.url)) ||
        isSubMenuActive(item.children)
    );
  };

  const renderSubMenu = (items: SubMenuItem[], level = 1) => (
    <div
      className={`ml-${level * 3} mt-1 space-y-1 border-l pl-3 border-primary-blue`}
    >
      {items.map((child) => {
        const isOpen = openMenus.includes(child.label);
        const isActive =
          (child.url && location.pathname.startsWith(child.url)) ||
          isSubMenuActive(child.children);
        const hasChildren = !!child.children?.length;

        return (
          <div key={child.label}>
            <div className="flex items-center justify-between">
              {child.url ? (
                <NavLink
                  to={child.url}
                  className={({ isActive: navActive }) =>
                    `flex-1 block py-1.5 px-2 text-sm rounded-md ${
                      navActive || isActive
                        ? "text-primary-blue font-semibold"
                        : "text-gray-700 hover:bg-gray-200 transition"
                    }`
                  }
                >
                  {child.label}
                </NavLink>
              ) : (
                <span
                  className={`flex-1 block py-1.5 px-2 text-sm rounded-md ${
                    isActive
                      ? "text-primary-blue font-semibold"
                      : "text-gray-700 hover:bg-gray-200 transition"
                  }`}
                >
                  {child.label}
                </span>
              )}

              {hasChildren && (
                <button onClick={() => toggleMenu(child.label)} className="px-2">
                  <i
                    className={`pi pi-chevron-${
                      isOpen ? "down" : "right"
                    } text-gray-500 text-xs`}
                  />
                </button>
              )}
            </div>

            <Collapsible isOpen={isOpen && hasChildren}>
              {hasChildren && renderSubMenu(child.children!, level + 1)}
            </Collapsible>
          </div>
        );
      })}
    </div>
  );

  return (
    <aside
      className={`${
        collapsed ? "w-16" : "w-64"
      } p-3 select-none flex flex-col transition-all duration-300`}
    >
      {/* Header */}
      <div
        className={`flex ${
          collapsed
            ? "flex-col items-center gap-2"
            : "flex-row justify-between items-center"
        } mb-4`}
      >
        <img
          src="/sct-logo.png"
          alt="logo"
          className="w-12 h-12 object-contain mx-2"
        />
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
          const isActive =
            (item.url && location.pathname.startsWith(item.url)) ||
            isSubMenuActive(item.children);
          const hasChildren = !!item.children?.length;

          return (
            <div key={item.label}>
              {item.url ? (
                <NavLink
                  to={item.url}
                  className={({ isActive: navActive }) =>
                    `flex items-center mt-1 w-full py-1 px-2 rounded-md transition ${
                      collapsed ? "justify-center" : "justify-between"
                    } ${
                      navActive || isActive
                        ? "bg-blue text-primary-blue font-semibold border-2 border-blue-200"
                        : "hover:bg-gray-200 text-gray-700"
                    }`
                  }
                >
                  <div className="flex items-center gap-2">
                    {item.icon && (
                      <i
                        className={`${item.icon} ${
                          isActive ? "text-primary-blue" : "text-gray-600"
                        }`}
                      />
                    )}
                    {!collapsed && <span>{item.label}</span>}
                  </div>
                </NavLink>
              ) : (
                //  Collapsible menu (has children)
                <button
                  onClick={() => toggleParent(item.label)}
                  className={`flex items-center justify-between mt-1 w-full py-1 px-2 rounded-md transition ${
                    collapsed ? "justify-center" : ""
                  } ${
                    isActive
                      ? "bg-blue text-primary-blue font-semibold border-2 border-blue-200"
                      : "hover:bg-gray-200 text-gray-700"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {item.icon && (
                      <i
                        className={`${item.icon} ${
                          isActive ? "text-primary-blue" : "text-gray-600"
                        }`}
                      />
                    )}
                    {!collapsed && <span>{item.label}</span>}
                  </div>

                  {!collapsed && hasChildren && (
                    <i
                      className={`pi pi-chevron-${
                        isOpen ? "down" : "right"
                      } text-gray-500 text-xs`}
                    />
                  )}
                </button>
              )}

              {/* Nested children */}
              {!collapsed && hasChildren && (
                <Collapsible isOpen={isOpen}>
                  {renderSubMenu(item.children!, 1)}
                </Collapsible>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
