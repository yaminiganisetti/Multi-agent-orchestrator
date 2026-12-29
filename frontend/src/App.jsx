
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

import Dashboard from "./pages/Dashboard";
import NewTask from "./pages/NewTask";
import History from "./pages/History";
import AgentMonitor from "./pages/AgentMonitor";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">

        <Sidebar />

        <div className="main-layout">
          <Header />

          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/new-task" element={<NewTask />} />
              <Route path="/history" element={<History />} />
              <Route path="/agents" element={<AgentMonitor />} />
            </Routes>
          </main>
        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;
