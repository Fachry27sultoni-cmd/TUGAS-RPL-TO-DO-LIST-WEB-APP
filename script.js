const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {

    taskList.innerHTML = "";

    if (tasks.length === 0) {

        taskList.innerHTML = `
            <p class="empty">
                Belum ada tugas 🎯
            </p>
        `;

        return;
    }

    tasks.forEach((task, index) => {

        const taskElement = document.createElement("div");

        taskElement.className = "task";

        if (task.completed) {
            taskElement.classList.add("completed");
        }

        taskElement.innerHTML = `

            <div
                class="task-content"
                onclick="completeTask(${index})"
            >

                <div class="check">
                    ${task.completed ? "✓" : ""}
                </div>

                <span>
                    ${task.text}
                </span>

            </div>

            <button
                class="delete-btn"
                onclick="deleteTask(${index})"
            >
                Hapus
            </button>

        `;

        taskList.appendChild(taskElement);

    });
}

function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {

        alert("Masukkan tugas terlebih dahulu!");

        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    saveTasks();

    displayTasks();

    taskInput.value = "";

    taskInput.focus();
}

function completeTask(index) {

    tasks[index].completed =
        !tasks[index].completed;

    saveTasks();

    displayTasks();
}

function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();

    displayTasks();
}

addButton.addEventListener(
    "click",
    addTask
);

taskInput.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {
            addTask();
        }

    }
);

displayTasks();
