import { useState } from "react";
import "./App.css";

function App() {
  const [activeMenu, setActiveMenu] = useState("Overview");
  const [showForm, setShowForm] = useState(false);

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Design login page",
      project: "Website Development",
      priority: "High",
      status: "In Progress"
    },
    {
      id: 2,
      title: "Create REST API",
      project: "Backend Development",
      priority: "Medium",
      status: "Pending"
    },
    {
      id: 3,
      title: "Fix dashboard layout",
      project: "DevFlow",
      priority: "High",
      status: "Completed"
    },
    {
      id: 4,
      title: "Database connection",
      project: "Backend Development",
      priority: "Low",
      status: "Pending"
    }
  ]);

  const [newTask, setNewTask] = useState({
    title: "",
    project: "",
    priority: "Medium"
  });

  // SEARCH AND FILTER STATES

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const menuItems = [
    "Overview",
    "My Projects",
    "My Tasks",
    "Issues",
    "Team"
  ];

  // HANDLE INPUT CHANGES

  function handleInputChange(event) {
    const { name, value } = event.target;

    setNewTask({
      ...newTask,
      [name]: value
    });
  }

  // CREATE TASK

  function handleCreateTask(event) {
    event.preventDefault();

    const task = {
      id: Date.now(),
      title: newTask.title.trim(),
      project: newTask.project.trim(),
      priority: newTask.priority,
      status: "Pending"
    };

    setTasks([...tasks, task]);

    setNewTask({
      title: "",
      project: "",
      priority: "Medium"
    });

    setShowForm(false);
  }

  // UPDATE TASK STATUS

  function handleStatusChange(id, newStatus) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, status: newStatus }
          : task
      )
    );
  }

  // DELETE TASK

  function handleDeleteTask(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (confirmDelete) {
      setTasks(
        tasks.filter((task) => task.id !== id)
      );
    }
  }

  // SEARCH AND FILTER TASKS

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(
        searchTerm.toLowerCase()
      );

    const matchesStatus =
      statusFilter === "All" ||
      task.status === statusFilter;

    const matchesPriority =
      priorityFilter === "All" ||
      task.priority === priorityFilter;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesPriority
    );
  });

  // CLEAR FILTERS

  function handleClearFilters() {
    setSearchTerm("");
    setStatusFilter("All");
    setPriorityFilter("All");
  }

  // DASHBOARD STATISTICS

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  return (
    <div className="app-container">

      <aside className="sidebar">

        <div className="logo">
          <span className="logo-icon">D</span>
          <h2>DevFlow</h2>
        </div>

        <p className="menu-label">WORKSPACE</p>

        <nav className="navigation">

          {menuItems.map((item) => (
            <button
              key={item}
              className={
                activeMenu === item
                  ? "nav-item active"
                  : "nav-item"
              }
              onClick={() => setActiveMenu(item)}
            >
              <span>◆</span>
              {item}
            </button>
          ))}

        </nav>

        <div className="sidebar-bottom">

          <div className="user-avatar">RL</div>

          <div>
            <h4>Ravindu Lakshan</h4>
            <p>Developer</p>
          </div>

        </div>

      </aside>

      <main className="main-content">

        <header className="topbar">

          <div>
            <p className="welcome-text">
              WORKSPACE / DEVFLOW
            </p>
            <h2>{activeMenu}</h2>
          </div>

          <div className="topbar-right">
            <span className="notification">♧</span>
            <div className="profile-avatar">RL</div>
          </div>

        </header>

        <section className="dashboard-content">

          <div className="page-heading">

            <div>
              <h1>Good Morning, Ravindu 👋</h1>
              <p>
                Here is what's happening with your projects today.
              </p>
            </div>

            <button
              className="add-button"
              onClick={() => setShowForm(true)}
            >
              + Create New Task
            </button>

          </div>

          {/* STATISTICS */}

          <section className="stats-grid">

            <div className="stat-card">
              <p>Total Tasks</p>
              <h2>{totalTasks}</h2>
              <span>All assigned tasks</span>
            </div>

            <div className="stat-card">
              <p>In Progress</p>
              <h2>{inProgressTasks}</h2>
              <span>Currently working</span>
            </div>

            <div className="stat-card">
              <p>Completed</p>
              <h2>{completedTasks}</h2>
              <span>Successfully finished</span>
            </div>

            <div className="stat-card">
              <p>Pending</p>
              <h2>{pendingTasks}</h2>
              <span>Waiting for action</span>
            </div>

          </section>

          {/* TASK MANAGEMENT */}

          <section className="content-grid">

            <div className="tasks-section">

              <div className="section-heading">

                <div>
                  <h2>Recent Tasks</h2>
                  <p>Manage your latest activities</p>
                </div>

                <span className="task-count">
                  {filteredTasks.length} Tasks
                </span>

              </div>

              {/* SEARCH AND FILTER */}

              <div className="filter-container">

                <input
                  type="text"
                  className="search-input"
                  placeholder="Search tasks..."
                  value={searchTerm}
                  onChange={(event) =>
                    setSearchTerm(event.target.value)
                  }
                />

                <select
                  className="filter-select"
                  value={statusFilter}
                  onChange={(event) =>
                    setStatusFilter(event.target.value)
                  }
                >
                  <option value="All">All Status</option>
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>

                <select
                  className="filter-select"
                  value={priorityFilter}
                  onChange={(event) =>
                    setPriorityFilter(event.target.value)
                  }
                >
                  <option value="All">All Priorities</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>

                <button
                  className="clear-button"
                  onClick={handleClearFilters}
                >
                  Clear
                </button>

              </div>

              {/* TASK LIST */}

              <div className="task-list">

                {filteredTasks.map((task) => (

                  <div className="task-row" key={task.id}>

                    <div className="task-info">
                      <h4>{task.title}</h4>
                      <p>{task.project}</p>
                    </div>

                    <span
                      className={`priority ${task.priority.toLowerCase()}`}
                    >
                      {task.priority}
                    </span>

                    <select
                      className={`status-select ${task.status.toLowerCase().replace(" ", "-")}`}
                      value={task.status}
                      onChange={(event) =>
                        handleStatusChange(
                          task.id,
                          event.target.value
                        )
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>

                    <button
                      className="delete-button"
                      onClick={() => handleDeleteTask(task.id)}
                      title="Delete task"
                    >
                      ×
                    </button>

                  </div>

                ))}

                {filteredTasks.length === 0 && (
                  <p className="empty-message">
                    No matching tasks found.
                  </p>
                )}

              </div>

            </div>

            {/* PROJECT PROGRESS */}

            <div className="projects-section">

              <div className="section-heading">
                <div>
                  <h2>Project Progress</h2>
                  <p>Current project overview</p>
                </div>
              </div>

              <div className="project-item">

                <div className="project-title">
                  <h4>DevFlow</h4>
                  <span>75%</span>
                </div>

                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: "75%" }}
                  ></div>
                </div>

              </div>

              <div className="project-item">

                <div className="project-title">
                  <h4>Website Development</h4>
                  <span>60%</span>
                </div>

                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: "60%" }}
                  ></div>
                </div>

              </div>

              <div className="project-item">

                <div className="project-title">
                  <h4>Backend Development</h4>
                  <span>35%</span>
                </div>

                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: "35%" }}
                  ></div>
                </div>

              </div>

            </div>

          </section>

        </section>

      </main>

      {/* CREATE TASK MODAL */}

      {showForm && (

        <div className="modal-overlay">

          <div className="task-modal">

            <div className="modal-header">

              <div>
                <h2>Create New Task</h2>
                <p>Add a new task to your workspace.</p>
              </div>

              <button
                className="close-button"
                onClick={() => setShowForm(false)}
              >
                ×
              </button>

            </div>

            <form onSubmit={handleCreateTask}>

              <label>Task Title</label>

              <input
                type="text"
                name="title"
                placeholder="Enter task title"
                value={newTask.title}
                onChange={handleInputChange}
                required
              />

              <label>Project Name</label>

              <input
                type="text"
                name="project"
                placeholder="Enter project name"
                value={newTask.project}
                onChange={handleInputChange}
                required
              />

              <label>Priority</label>

              <select
                name="priority"
                value={newTask.priority}
                onChange={handleInputChange}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>

              <button
                type="submit"
                className="submit-button"
              >
                Create Task
              </button>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default App;