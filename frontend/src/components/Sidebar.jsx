import {
  LayoutDashboard,
  Users,
  BarChart3,
  Upload,
  Settings,
  User,
  LogOut,
} from "lucide-react";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: Users, label: "Suppliers" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Upload, label: "CSV Upload" },
  { icon: Settings, label: "Settings" },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div>
        <h1 className="logo">
          Trust<span>AI</span>
        </h1>

        <p className="logo-subtitle">
          Supplier Intelligence
        </p>

        <nav className="sidebar-menu">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label} className="menu-item">
                <Icon size={20} />
                <span>{item.label}</span>
              </div>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-footer">
        <div className="menu-item">
          <User size={20} />
          <span>Admin</span>
        </div>

        <div className="menu-item logout">
          <LogOut size={20} />
          <span>Logout</span>
        </div>
      </div>
    </aside>
  );
}