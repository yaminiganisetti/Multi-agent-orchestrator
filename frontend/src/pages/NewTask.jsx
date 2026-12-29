
import { useState } from "react";
import {
    ClipboardList,
    Sparkles,
    Send,
    RotateCcw,
    Lightbulb
} from "lucide-react";

function NewTask() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("Business Research");
    const [priority, setPriority] = useState("Medium");
    const [message, setMessage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim() || !description.trim()) {
            setMessage("Please fill in the task title and description.");
            return;
        }

        setMessage("Task details validated! Backend integration will come later.");
    };

    const handleClear = () => {
        setTitle("");
        setDescription("");
        setCategory("Business Research");
        setPriority("Medium");
        setMessage("");
    };

    return (
        <div className="new-task-page">

            <div className="page-heading">
                <div>
                    <span className="page-eyebrow">WORKSPACE / NEW TASK</span>
                    <h1>Create a New Task</h1>
                    <p>
                        Describe your goal. AgentFlow will eventually
                        coordinate specialized AI agents to complete it.
                    </p>
                </div>
            </div>

            <div className="task-layout">

                <form className="task-form" onSubmit={handleSubmit}>

                    <div className="form-section-heading">
                        <ClipboardList size={21} />
                        <h2>Task Information</h2>
                    </div>

                    <div className="form-group">
                        <label htmlFor="task-title">Task Title *</label>

                        <input
                            id="task-title"
                            type="text"
                            placeholder="e.g. Tesla Market Research"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            maxLength={100}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="task-description">
                            Task Description *
                        </label>

                        <textarea
                            id="task-description"
                            placeholder="Describe what you want the AI agents to accomplish. Be as specific as possible..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={7}
                            maxLength={3000}
                        />

                        <span className="character-count">
                            {description.length}/3000 characters
                        </span>
                    </div>

                    <div className="form-row">

                        <div className="form-group">
                            <label htmlFor="task-category">Task Category</label>

                            <select
                                id="task-category"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                            >
                                <option>Business Research</option>
                                <option>Market Analysis</option>
                                <option>Competitor Analysis</option>
                                <option>Report Generation</option>
                                <option>General Research</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="task-priority">Priority</label>

                            <select
                                id="task-priority"
                                value={priority}
                                onChange={(e) => setPriority(e.target.value)}
                            >
                                <option>Low</option>
                                <option>Medium</option>
                                <option>High</option>
                            </select>
                        </div>

                    </div>

                    {message && (
                        <div className="form-message">
                            {message}
                        </div>
                    )}

                    <div className="form-actions">
                        <button
                            type="button"
                            className="secondary-button"
                            onClick={handleClear}
                        >
                            <RotateCcw size={17} />
                            Clear
                        </button>

                        <button type="submit" className="primary-button">
                            <Send size={17} />
                            Create Task
                        </button>
                    </div>

                </form>

                <aside className="task-tips">

                    <div className="tips-icon">
                        <Sparkles size={23} />
                    </div>

                    <h3>Tips for better results</h3>

                    <p>
                        Give your AI agents clear instructions to help
                        them complete your task effectively.
                    </p>

                    <div className="tip-item">
                        <Lightbulb size={18} />
                        <span>Be specific about your objective.</span>
                    </div>

                    <div className="tip-item">
                        <Lightbulb size={18} />
                        <span>Include relevant company or industry names.</span>
                    </div>

                    <div className="tip-item">
                        <Lightbulb size={18} />
                        <span>Explain what kind of final output you expect.</span>
                    </div>

                    <div className="example-box">
                        <strong>Example task</strong>
                        <p>
                            Research Tesla, identify its top competitors,
                            compare market positions, and prepare a
                            structured business report.
                        </p>
                    </div>

                </aside>

            </div>

        </div>
    );
}

export default NewTask;
