const taskInput = document.getElementById("taskInput");
const timeInput = document.getElementById("timeInput");
const taskList = document.getElementById("taskList");

let tasks = [];

function addTask() {
    const text = taskInput.value.trim();
    const time = timeInput.value;

    if (text === "" || time === "") {
        alert("Please enter task and time");
        return;
    }

    const task = {
        id: Date.now(),
        text,
        time,
        completed: false,
        alerted: false
    };

    tasks.push(task);
    renderTasks();

    taskInput.value = "";
    timeInput.value = "";
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");

        const info = document.createElement("div");
        info.className = "task-info";

        const span = document.createElement("span");
        span.textContent = task.text;
        span.onclick = () => {
            task.completed = !task.completed;
            li.classList.toggle("completed");
        };

        const timeSpan = document.createElement("span");
        timeSpan.className = "task-time";
        timeSpan.textContent = `⏰ ${task.time}`;

        info.appendChild(span);
        info.appendChild(timeSpan);

        const buttons = document.createElement("div");
        buttons.className = "task-buttons";

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete";
        deleteBtn.onclick = () => {
            tasks = tasks.filter(t => t.id !== task.id);
            renderTasks();
        };

        buttons.appendChild(deleteBtn);

        li.appendChild(info);
        li.appendChild(buttons);

        taskList.appendChild(li);
    });
}

/* 🔔 REMINDER CHECK (every 30 seconds) */
setInterval(() => {
    const now = new Date();
    const currentTime =
        now.getHours().toString().padStart(2, "0") + ":" +
        now.getMinutes().toString().padStart(2, "0");

    tasks.forEach(task => {
        if (
            task.time === currentTime &&
            !task.alerted &&
            !task.completed
        ) {
            alert(`⏰ Reminder: ${task.text}`);
            task.alerted = true;
        }
    });
}, 30000);
