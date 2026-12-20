import {
  LayoutDashboard,
  ChartNoAxesCombined,
  BrainCircuit,
  Upload,
  FileText,
  Settings,
  Activity
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Analytics", path: "/analytics", icon: ChartNoAxesCombined },
  { name: "Predictions", path: "/predictions", icon: BrainCircuit },
  { name: "Data Upload", path: "/upload", icon: Upload },
  { name: "Reports", path: "/reports", icon: FileText },
  { name: "Settings", path: "/settings", icon: Settings }
];

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="brand">
        <div className="brand-icon">
          <Activity size={25} />
        </div>

        <div>
          <h2>SMART<span>TRAFFIC</span></h2>
          <p>INTELLIGENCE SYSTEM</p>
        </div>
      </div>

      <div className="sidebar-label">
        MAIN MENU
      </div>

      <nav className="sidebar-nav">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "nav-item active" : "nav-item"
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}

      </nav>

      <div className="sidebar-bottom">

        <div className="system-status">
          <span className="status-dot"></span>
          SYSTEM ONLINE
        </div>

        <p>Smart Traffic Analytics</p>
        <p>Version 1.0.0</p>

      </div>

    </aside>
  );
}

export default Sidebar;