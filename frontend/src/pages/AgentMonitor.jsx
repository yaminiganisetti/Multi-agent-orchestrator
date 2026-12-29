
import {
    Bot,
    Search,
    BarChart3,
    Users,
    FileText,
    Activity,
    CheckCircle2,
    Clock,
    Cpu
} from "lucide-react";

function AgentMonitor() {

    const agents = [
        {
            id: 1,
            name: "Research Agent",
            role: "Information Gathering",
            description:
                "Collects relevant information, identifies important facts, and prepares research summaries.",
            icon: Search,
            status: "Active",
            tasks: 12,
            completed: 10,
            model: "LLM Research"
        },
        {
            id: 2,
            name: "Analysis Agent",
            role: "Data Analysis",
            description:
                "Analyzes collected information, identifies patterns, and generates meaningful insights.",
            icon: BarChart3,
            status: "Active",
            tasks: 8,
            completed: 7,
            model: "LLM Analysis"
        },
        {
            id: 3,
            name: "Competitor Agent",
            role: "Competitor Research",
            description:
                "Identifies competitors and compares their products, strengths, and market positions.",
            icon: Users,
            status: "Idle",
            tasks: 6,
            completed: 5,
            model: "LLM Research"
        },
        {
            id: 4,
            name: "Report Agent",
            role: "Report Generation",
            description:
                "Combines agent outputs and creates structured reports with useful conclusions.",
            icon: FileText,
            status: "Idle",
            tasks: 5,
            completed: 5,
            model: "LLM Writer"
        }
    ];

    const activeCount = agents.filter(
        (agent) => agent.status === "Active"
    ).length;

    const idleCount = agents.filter(
        (agent) => agent.status === "Idle"
    ).length;

    const totalTasks = agents.reduce(
        (total, agent) => total + agent.tasks,
        0
    );

    return (
        <div className="agent-monitor-page">

            {/* Page Heading */}

            <div className="page-heading">
                <span className="page-eyebrow">
                    WORKSPACE / AGENT MONITOR
                </span>

                <h1>Agent Monitor</h1>

                <p>
                    Monitor your specialized AI workforce and
                    understand their responsibilities.
                </p>
            </div>

            {/* Statistics */}

            <section className="agent-stats-grid">

                <div className="agent-stat-card">
                    <div className="agent-stat-icon">
                        <Bot size={21} />
                    </div>
                    <span>Total Agents</span>
                    <h2>{agents.length}</h2>
                </div>

                <div className="agent-stat-card">
                    <div className="agent-stat-icon active-icon">
                        <Activity size={21} />
                    </div>
                    <span>Active Agents</span>
                    <h2>{activeCount}</h2>
                </div>

                <div className="agent-stat-card">
                    <div className="agent-stat-icon idle-icon">
                        <Clock size={21} />
                    </div>
                    <span>Idle Agents</span>
                    <h2>{idleCount}</h2>
                </div>

                <div className="agent-stat-card">
                    <div className="agent-stat-icon task-icon">
                        <CheckCircle2 size={21} />
                    </div>
                    <span>Assigned Tasks</span>
                    <h2>{totalTasks}</h2>
                </div>

            </section>

            {/* Agents List */}

            <section className="dashboard-section">

                <div className="section-heading">
                    <div>
                        <h2>Specialized Agents</h2>
                        <p>Meet your AI workforce</p>
                    </div>

                    <span className="agent-count">
                        {agents.length} Agents
                    </span>
                </div>

                <div className="monitor-agents-grid">

                    {agents.map((agent) => {
                        const Icon = agent.icon;

                        return (
                            <div className="monitor-agent-card" key={agent.id}>

                                <div className="monitor-card-top">

                                    <div className="monitor-agent-icon">
                                        <Icon size={24} />
                                    </div>

                                    <span
                                        className={
                                            agent.status === "Active"
                                                ? "monitor-status active"
                                                : "monitor-status idle"
                                        }
                                    >
                                        <span className="status-dot"></span>
                                        {agent.status}
                                    </span>

                                </div>

                                <h3>{agent.name}</h3>

                                <span className="agent-role">
                                    {agent.role}
                                </span>

                                <p className="agent-description">
                                    {agent.description}
                                </p>

                                <div className="agent-details">

                                    <div>
                                        <span>Assigned Tasks</span>
                                        <strong>{agent.tasks}</strong>
                                    </div>

                                    <div>
                                        <span>Completed</span>
                                        <strong>{agent.completed}</strong>
                                    </div>

                                </div>

                                <div className="agent-model">
                                    <Cpu size={15} />
                                    <span>{agent.model}</span>
                                </div>

                            </div>
                        );
                    })}

                </div>

            </section>

            {/* Workflow Information */}

            <section className="agent-workflow-info">

                <div className="workflow-info-icon">
                    <Activity size={23} />
                </div>

                <div>
                    <h3>How AgentFlow Works</h3>
                    <p>
                        The Orchestrator receives a user request,
                        distributes responsibilities among specialized
                        agents, collects their results, and combines
                        everything into one final response.
                    </p>
                </div>

            </section>

        </div>
    );
}

export default AgentMonitor;
