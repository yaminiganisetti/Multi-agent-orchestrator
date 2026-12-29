
import { Bell, Search, UserCircle } from "lucide-react";

function Header() {
    return (
        <header className="header">
            <div className="header-search">
                <Search size={18} />
                <input
                    type="text"
                    placeholder="Search tasks, agents..."
                />
            </div>

            <div className="header-actions">
                <button className="notification-button">
                    <Bell size={20} />
                </button>

                <div className="user-profile">
                    <UserCircle size={30} />
                    <div>
                        <strong>My Workspace</strong>
                        <span>Administrator</span>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;
