import { Bell, Search } from "lucide-react";

export default function Navbar() {
  return (
    <header className="navbar">
      <div>
        <h2>AI Supplier Risk Intelligence</h2>
        <p>Real-time Monitoring Dashboard</p>
      </div>

      <div className="navbar-right">
        <div className="search">
          <Search size={18} />
          <input placeholder="Search..." />
        </div>

        <Bell className="icon" />

        <div className="avatar">
          SK
        </div>
      </div>
    </header>
  );
}