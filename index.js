
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const priority = document.getElementById("priority");
const taskDate = document.getElementById("taskDate");
const taskList = document.getElementById("taskList");
const filterTasks = document.getElementById("filterTasks");

let tasks = JSON.parse(localStorage.getItem("studentTasks")) || [];

// Add Task
taskForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const newTask = {
        id: Date.now(),
        title: taskInput.value.trim(),
        priority: priority.value,
        date: taskDate.value,
        completed: false
    };

    if (!newTask.title || !newTask.date) return;

    tasks.push(newTask);

    saveTasks();

    taskForm.reset();

    renderTasks();
});

// Save Tasks
function saveTasks() {
    localStorage.setItem("studentTasks", JSON.stringify(tasks));
}

// Display Tasks
function renderTasks() {

    taskList.innerHTML = "";

    const filterValue = filterTasks.value;

    const filteredTasks = tasks.filter((task) => {

        if (filterValue === "Pending") {
            return !task.completed;
        }

        if (filterValue === "Completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach((task) => {

        const taskCard = document.createElement("div");

        taskCard.className = `task-card ${task.completed ? "completed" : ""}`;

        taskCard.innerHTML = `
            <div class="task-info">
                <h3>${escapeHTML(task.title)}</h3>
                <p>Due Date: ${escapeHTML(task.date)}</p>
                <p class="priority ${task.priority}">
                    ${task.priority} Priority
                </p>
            </div>

            <div class="task-actions">
                <button class="complete-btn" data-action="toggle" data-id="${task.id}">
                    ${task.completed ? "Undo" : "Complete"}
                </button>

                <button class="delete-btn" data-action="delete" data-id="${task.id}">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(taskCard);
    });

    document.getElementById("emptyMessage").style.display =
        filteredTasks.length === 0 ? "block" : "none";

    updateStats();
}

// Safe text display
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Complete / Delete Task
taskList.addEventListener("click", function (e) {

    const button = e.target.closest("button");

    if (!button) return;

    const taskId = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "toggle") {

        tasks = tasks.map((task) => {
            if (task.id === taskId) {
                return {
                    ...task,
                    completed: !task.completed
                };
            }

            return task;
        });

    }

    if (action === "delete") {

        tasks = tasks.filter((task) => task.id !== taskId);

    }

    saveTasks();

    renderTasks();
});

// Filter Tasks
filterTasks.addEventListener("change", renderTasks);

// Update Statistics
function updateStats() {

    const total = tasks.length;

    const completed = tasks.filter(
        (task) => task.completed
    ).length;

    const pending = total - completed;

    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("pendingTasks").textContent = pending;
}

// Initial Display
renderTasks();
