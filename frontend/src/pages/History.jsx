
import { useMemo, useState } from "react";
import {
    Search,
    Clock3,
    Bot,
    CheckCircle2,
    CircleAlert,
    CircleDashed,
    Eye,
    X,
    CalendarDays,
    FileText,
    ListTodo,
} from "lucide-react";

const sampleTasks = [
    {
        id: 1,
        name: "Tesla Company Market Research",
        description:
            "Research Tesla, analyze its competitors, evaluate market position and prepare a business report.",
        status: "Completed",
        date: "Dec 28, 2026",
        duration: "2m 34s",
        agents: 4,
        agentNames: ["Research Agent", "Competitor Agent", "Market Analysis Agent", "Report Agent"],
    },
    {
        id: 2,
        name: "E-commerce Market Analysis",
        description:
            "Analyze the e-commerce industry, market opportunities and emerging trends.",
        status: "Running",
        date: "Dec 29, 2026",
        duration: "1m 12s",
        agents: 3,
        agentNames: ["Research Agent", "Market Analysis Agent", "Report Agent"],
    },
    {
        id: 3,
        name: "AI Startup Business Report",
        description:
            "Study AI startup opportunities and prepare a business feasibility report.",
        status: "Completed",
        date: "Dec 27, 2026",
        duration: "3m 08s",
        agents: 4,
        agentNames: ["Research Agent", "Competitor Agent", "Market Analysis Agent", "Report Agent"],
    },
    {
        id: 4,
        name: "Healthcare Industry Research",
        description:
            "Research healthcare technology trends and identify market opportunities.",
        status: "Failed",
        date: "Dec 26, 2026",
        duration: "45s",
        agents: 2,
        agentNames: ["Research Agent", "Market Analysis Agent"],
    },
    {
        id: 5,
        name: "Electric Vehicle Competitor Analysis",
        description:
            "Compare major electric vehicle companies and their market strategies.",
        status: "Completed",
        date: "Dec 25, 2026",
        duration: "2m 51s",
        agents: 4,
        agentNames: ["Research Agent", "Competitor Agent", "Market Analysis Agent", "Report Agent"],
    },
    {
        id: 6,
        name: "Technology Industry Report",
        description:
            "Prepare a report covering the latest technology industry developments.",
        status: "Pending",
        date: "Dec 29, 2026",
        duration: "Not started",
        agents: 0,
        agentNames: [],
    },
];

function History() {
    const [tasks] = useState(sampleTasks);
    const [search, setSearch] = useState("");
    const [activeFilter, setActiveFilter] = useState("All");
    const [selectedTask, setSelectedTask] = useState(null);

    const filters = ["All", "Completed", "Running", "Failed", "Pending"];

    const filteredTasks = useMemo(() => {
        return tasks.filter((task) => {
            const matchesSearch = task.name
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchesFilter =
                activeFilter === "All" || task.status === activeFilter;

            return matchesSearch && matchesFilter;
        });
    }, [tasks, search, activeFilter]);

    const completedCount = tasks.filter(
        (task) => task.status === "Completed"
    ).length;

    const runningCount = tasks.filter(
        (task) => task.status === "Running"
    ).length;

    const failedCount = tasks.filter(
        (task) => task.status === "Failed"
    ).length;

    const getStatusIcon = (status) => {
        switch (status) {
            case "Completed":
                return <CheckCircle2 size={14} />;
            case "Running":
                return <Clock3 size={14} />;
            case "Failed":
                return <CircleAlert size={14} />;
            default:
                return <CircleDashed size={14} />;
        }
    };

    return (
        <div className="history-page">

            {/* Page Heading */}
            <div className="page-heading">
                <span className="page-eyebrow">TASK MANAGEMENT</span>
                <h1>Task History</h1>
                <p>
                    Track, search and review all your previously submitted tasks.
                </p>
            </div>

            {/* Statistics */}
            <div className="history-stats-grid">

                <div className="history-stat-card">
                    <div className="history-stat-top">
                        <span>Total Tasks</span>
                        <div className="history-stat-icon blue">
                            <ListTodo size={19} />
                        </div>
                    </div>
                    <h2>{tasks.length}</h2>
                    <p>All submitted tasks</p>
                </div>

                <div className="history-stat-card">
                    <div className="history-stat-top">
                        <span>Completed</span>
                        <div className="history-stat-icon green">
                            <CheckCircle2 size={19} />
                        </div>
                    </div>
                    <h2>{completedCount}</h2>
                    <p>Successfully completed</p>
                </div>

                <div className="history-stat-card">
                    <div className="history-stat-top">
                        <span>Running</span>
                        <div className="history-stat-icon orange">
                            <Clock3 size={19} />
                        </div>
                    </div>
                    <h2>{runningCount}</h2>
                    <p>Currently processing</p>
                </div>

                <div className="history-stat-card">
                    <div className="history-stat-top">
                        <span>Failed</span>
                        <div className="history-stat-icon red">
                            <CircleAlert size={19} />
                        </div>
                    </div>
                    <h2>{failedCount}</h2>
                    <p>Tasks that need attention</p>
                </div>

            </div>

            {/* Task History Section */}
            <section className="history-section">

                <div className="history-section-heading">
                    <div>
                        <h2>All Tasks</h2>
                        <p>View and manage your task execution history.</p>
                    </div>

                    <span className="history-total">
                        {filteredTasks.length} tasks found
                    </span>
                </div>

                {/* Search */}
                <div className="history-toolbar">

                    <div className="history-search">
                        <Search size={18} />
                        <input
                            type="text"
                            placeholder="Search tasks by name..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                </div>

                {/* Filters */}
                <div className="history-filters">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            className={`history-filter ${activeFilter === filter ? "active" : ""
                                }`}
                            onClick={() => setActiveFilter(filter)}
                        >
                            {filter}
                            {filter === "All" && (
                                <span className="filter-count">{tasks.length}</span>
                            )}
                        </button>
                    ))}
                </div>

                {/* Table */}
                <div className="tasks-table-wrapper">
                    <table className="tasks-table history-table">
                        <thead>
                            <tr>
                                <th>Task Name</th>
                                <th>Status</th>
                                <th>Date</th>
                                <th>Duration</th>
                                <th>Agents</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredTasks.length > 0 ? (
                                filteredTasks.map((task) => (
                                    <tr key={task.id}>
                                        <td>
                                            <span className="task-name">{task.name}</span>
                                        </td>

                                        <td>
                                            <span
                                                className={`task-status ${task.status.toLowerCase()}`}
                                            >
                                                {getStatusIcon(task.status)}
                                                {task.status}
                                            </span>
                                        </td>

                                        <td>{task.date}</td>
                                        <td>{task.duration}</td>
                                        <td>
                                            <span className="history-agent-count">
                                                <Bot size={15} />
                                                {task.agents}
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                className="history-view-button"
                                                onClick={() => setSelectedTask(task)}
                                                aria-label={`View ${task.name}`}
                                            >
                                                <Eye size={16} />
                                                View
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6">
                                        <div className="history-empty">
                                            <Search size={28} />
                                            <h3>No tasks found</h3>
                                            <p>
                                                Try changing your search or selecting another filter.
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

            </section>

            {/* Task Details Modal */}
            {selectedTask && (
                <div
                    className="history-modal-overlay"
                    onClick={() => setSelectedTask(null)}
                >
                    <div
                        className="history-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="history-modal-header">
                            <div>
                                <span className="page-eyebrow">TASK DETAILS</span>
                                <h2>{selectedTask.name}</h2>
                            </div>

                            <button
                                className="history-modal-close"
                                onClick={() => setSelectedTask(null)}
                                aria-label="Close task details"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="history-modal-body">

                            <div className="history-detail-status">
                                <span className="detail-label">Current Status</span>
                                <span
                                    className={`task-status ${selectedTask.status.toLowerCase()}`}
                                >
                                    {getStatusIcon(selectedTask.status)}
                                    {selectedTask.status}
                                </span>
                            </div>

                            <div className="history-description">
                                <h4>
                                    <FileText size={16} />
                                    Task Description
                                </h4>
                                <p>{selectedTask.description}</p>
                            </div>

                            <div className="history-detail-grid">
                                <div>
                                    <span>
                                        <CalendarDays size={15} /> Created Date
                                    </span>
                                    <strong>{selectedTask.date}</strong>
                                </div>

                                <div>
                                    <span>
                                        <Clock3 size={15} /> Duration
                                    </span>
                                    <strong>{selectedTask.duration}</strong>
                                </div>

                                <div>
                                    <span>
                                        <Bot size={15} /> Total Agents
                                    </span>
                                    <strong>{selectedTask.agents}</strong>
                                </div>
                            </div>

                            <div className="history-agent-list">
                                <h4>Assigned Agents</h4>

                                {selectedTask.agentNames.length > 0 ? (
                                    selectedTask.agentNames.map((agent) => (
                                        <div className="history-agent-item" key={agent}>
                                            <div className="history-agent-small-icon">
                                                <Bot size={16} />
                                            </div>
                                            <span>{agent}</span>
                                        </div>
                                    ))
                                ) : (
                                    <p className="history-no-agents">
                                        No agents have started working on this task.
                                    </p>
                                )}
                            </div>

                        </div>

                        <div className="history-modal-footer">
                            <button
                                className="secondary-button"
                                onClick={() => setSelectedTask(null)}
                            >
                                Close
                            </button>
                        </div>

                    </div>
                </div>
            )}

        </div>
    );
}

export default History;
