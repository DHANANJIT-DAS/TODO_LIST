const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const empty = document.getElementById("empty");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();

addBtn.addEventListener("click", addTask);
input.addEventListener("keypress", e => {
    if (e.key === "Enter") addTask();
});

function addTask() {
    const text = input.value.trim();
    if (!text) return;

    tasks.push({ text, completed: false });
    saveAndRender();
    input.value = "";
}

function renderTasks() {
    taskList.innerHTML = "";
    empty.style.display = tasks.length ? "none" : "block";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = `task ${task.completed ? "completed" : ""}`;

        li.innerHTML = `
            <div class="task-left">
                <input type="checkbox" ${task.completed ? "checked" : ""}>
                <span>${task.text}</span>
            </div>
            <button class="delete">✕</button>
        `;

        li.querySelector("input").addEventListener("change", () => {
            task.completed = !task.completed;
            saveAndRender();
        });

        li.querySelector(".delete").addEventListener("click", () => {
            tasks.splice(index, 1);
            saveAndRender();
        });

        taskList.appendChild(li);
    });
}

function saveAndRender() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}
