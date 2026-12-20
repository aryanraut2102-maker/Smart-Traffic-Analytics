import { Search, Bell, CalendarDays } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">

      <div>
        <p className="welcome-text">
          INTELLIGENT TRANSPORT SYSTEM
        </p>

        <h2>Traffic Overview</h2>
      </div>

      <div className="navbar-actions">

        <div className="search-box">
          <Search size={17} />
          <input placeholder="Search analytics..." />
        </div>

        <button className="icon-button">
          <Bell size={19} />
          <span className="notification-dot"></span>
        </button>

        <div className="date-box">
          <CalendarDays size={17} />
          <span>Traffic Monitor</span>
        </div>

      </div>

    </header>
  );
}

export default Navbar;