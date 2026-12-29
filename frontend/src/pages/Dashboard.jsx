
import {
    ClipboardList,
    CheckCircle2,
    Clock,
    Bot,
    Search,
    BarChart3,
    FileText,
    ArrowUpRight,
    Plus
} from "lucide-react";

import { Link } from "react-router-dom";

function Dashboard() {
    const stats = [
        {
            title: "Total Tasks",
            value: "24",
            icon: ClipboardList,
            change: "All tasks created"
        },
        {
            title: "Completed Tasks",
            value: "18",
            icon: CheckCircle2,
            change: "Successfully completed"
        },
        {
            title: "Running Tasks",
            value: "3",
            icon: Clock,
            change: "Currently processing"
        },
        {
            title: "Available Agents",
            value: "4",
            icon: Bot,
            change: "Ready to work"
        }
    ];

    const agents = [
        {
            name: "Research Agent",
            description: "Collects relevant information",
            icon: Search,
            status: "Active"
        },
        {
            name: "Analysis Agent",
            description: "Analyzes collected information",
            icon: BarChart3,
            status: "Active"
        },
        {
            name: "Competitor Agent",
            description: "Studies market competitors",
            icon: Bot,
            status: "Active"
        },
        {
            name: "Report Agent",
            description: "Generates final reports",
            icon: FileText,
            status: "Active"
        }
    ];

    const tasks = [
        {
            name: "Tesla Market Research",
            type: "Business Analysis",
            status: "Completed",
            date: "Today"
        },
        {
            name: "Competitor Analysis",
            type: "Market Research",
            status: "Running",
            date: "Today"
        },
        {
            name: "Company Performance Report",
            type: "Report Generation",
            status: "Completed",
            date: "Yesterday"
        }
    ];

    return (
        <div className="dashboard-page">

            {/* Welcome Section */}
            <section className="welcome-section">
                <div>
                    <p className="welcome-label">WORKSPACE OVERVIEW</p>
                    <h1>Welcome to AgentFlow</h1>
                    <p>
                        Manage your AI agents and automate complex tasks
                        from one place.
                    </p>
                </div>

                <Link to="/new-task" className="primary-button">
                    <Plus size={18} />
                    New Task
                </Link>
            </section>

            {/* Statistics */}
            <section className="stats-grid">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div className="stat-card" key={stat.title}>
                            <div className="stat-top">
                                <span>{stat.title}</span>
                                <div className="stat-icon">
                                    <Icon size={21} />
                                </div>
                            </div>

                            <h2>{stat.value}</h2>
                            <p>{stat.change}</p>
                        </div>
                    );
                })}
            </section>

            {/* AI Agents */}
            <section className="dashboard-section">
                <div className="section-heading">
                    <div>
                        <h2>AI Agents</h2>
                        <p>Your specialized AI workforce</p>
                    </div>

                    <Link to="/agents" className="text-link">
                        View all <ArrowUpRight size={16} />
                    </Link>
                </div>

                <div className="agents-grid">
                    {agents.map((agent) => {
                        const Icon = agent.icon;

                        return (
                            <div className="agent-card" key={agent.name}>
                                <div className="agent-card-top">
                                    <div className="agent-icon">
                                        <Icon size={22} />
                                    </div>

                                    <span className="status-badge">
                                        <span className="status-dot"></span>
                                        {agent.status}
                                    </span>
                                </div>

                                <h3>{agent.name}</h3>
                                <p>{agent.description}</p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Recent Tasks */}
            <section className="dashboard-section">
                <div className="section-heading">
                    <div>
                        <h2>Recent Tasks</h2>
                        <p>Overview of your recent activity</p>
                    </div>

                    <Link to="/history" className="text-link">
                        View history <ArrowUpRight size={16} />
                    </Link>
                </div>

                <div className="tasks-table-wrapper">
                    <table className="tasks-table">
                        <thead>
                            <tr>
                                <th>Task Name</th>
                                <th>Category</th>
                                <th>Status</th>
                                <th>Date</th>
                            </tr>
                        </thead>

                        <tbody>
                            {tasks.map((task, index) => (
                                <tr key={index}>
                                    <td className="task-name">{task.name}</td>
                                    <td>{task.type}</td>
                                    <td>
                                        <span
                                            className={
                                                task.status === "Completed"
                                                    ? "task-status completed"
                                                    : "task-status running"
                                            }
                                        >
                                            {task.status}
                                        </span>
                                    </td>
                                    <td>{task.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

        </div>
    );
}

export default Dashboard;
