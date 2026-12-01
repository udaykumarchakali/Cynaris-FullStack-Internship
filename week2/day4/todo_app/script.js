
const taskInput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");

let tasks = JSON.parse(localStorage.getItem("todoTasks")) || [];

function saveTasks() {
    localStorage.setItem("todoTasks", JSON.stringify(tasks));
}

function displayTasks() {
    taskList.textContent = "";

    if (tasks.length === 0) {
        const emptyMessage = document.createElement("li");
        emptyMessage.classList.add("empty");
        emptyMessage.textContent = "No tasks yet. Add your first task!";
        taskList.appendChild(emptyMessage);
        return;
    }

    tasks.forEach((task) => {
        const li = document.createElement("li");
        li.classList.add("task-item");

        if (task.completed) {
            li.classList.add("completed");
        }

        const span = document.createElement("span");
        span.classList.add("task-text");
        span.textContent = task.text;

        const completeBtn = document.createElement("button");
        completeBtn.classList.add("complete-btn");
        completeBtn.textContent = task.completed ? "Undo" : "Complete";
        completeBtn.dataset.id = task.id;
        completeBtn.dataset.action = "complete";

        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("delete-btn");
        deleteBtn.textContent = "Delete";
        deleteBtn.dataset.id = task.id;
        deleteBtn.dataset.action = "delete";

        li.append(span, completeBtn, deleteBtn);
        taskList.appendChild(li);
    });
}

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now().toString(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    displayTasks();

    taskInput.value = "";
    taskInput.focus();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addTask();
    }
});

// Event delegation: one listener handles all task buttons.
taskList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");

    if (!button || !taskList.contains(button)) {
        return;
    }

    const taskId = button.dataset.id;
    const action = button.dataset.action;

    if (action === "complete") {
        tasks = tasks.map((task) => {
            if (task.id === taskId) {
                return { ...task, completed: !task.completed };
            }

            return task;
        });
    }

    if (action === "delete") {
        tasks = tasks.filter((task) => task.id !== taskId);
    }

    saveTasks();
    displayTasks();
});

displayTasks();
