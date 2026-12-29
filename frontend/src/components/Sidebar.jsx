
import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    PlusCircle,
    Bot,
    History,
    Settings,
    Workflow
} from "lucide-react";

function Sidebar() {
    const menuItems = [
        { name: "Dashboard", path: "/", icon: LayoutDashboard },
        { name: "New Task", path: "/new-task", icon: PlusCircle },
        { name: "Agent Monitor", path: "/agents", icon: Bot },
        { name: "Task History", path: "/history", icon: History },
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <Workflow size={28} />
                <h2>AgentFlow</h2>
            </div>

            <p className="sidebar-label">WORKSPACE</p>

            <nav className="sidebar-menu">
                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                isActive ? "menu-item active" : "menu-item"
                            }
                        >
                            <Icon size={19} />
                            <span>{item.name}</span>
                        </NavLink>
                    );
                })}
            </nav>

            <div className="sidebar-bottom">
                <Settings size={19} />
                <span>Settings</span>
            </div>
        </aside>
    );
}

export default Sidebar;
