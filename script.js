const btn = document.querySelector("form button");
const input = document.querySelector("form input");
const task = document.querySelector(".task-container");
const emptyState = document.querySelector(".empty-state");
const totalTask = document.querySelector(".total-task");
const completedTask = document.querySelector(".completed-task");
const allBtn = document.querySelector("#all-btn");
const activeBtn = document.querySelector("#active-btn");
const completedBtn = document.querySelector("#completed-btn");
let tasks = [];

btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  const currentTask = input.value;

  if (!validateTask(currentTask)) {
    return;
  }

  if (emptyState && task.contains(emptyState)) {
    emptyState.remove();
  }
  const newTask = {
    id: Date.now(),
    text: currentTask,
    completed: false,
  };
  tasks.push(newTask);
  saveTasks();
  createTask(newTask);
  updateTaskCount();

  input.value = "";
});
const validateTask = (text) => {
  if (text.trim().length === 0) {
    alert("Please enter a valid task");
    return false;
  }

  return true;
};

const createTask = (taskObj) => {
  const taskItem = document.createElement("div");
  taskItem.classList.add("task-item");
  taskItem.dataset.id = taskObj.id;
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const taskText = document.createElement("span");
  taskText.innerText = taskObj.text;
  const editBtn = document.createElement("button");
  editBtn.innerText = "Edit";
  editBtn.classList.add("edit-btn");
  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";
  deleteBtn.classList.add("delete-btn");
  if (taskObj.completed) {
    checkbox.checked = true;
    taskText.classList.add("completed");
  }
  checkbox.addEventListener("change", taskCompleted);
  deleteBtn.addEventListener("click", deleteTask);
  editBtn.addEventListener("click", editTask);
  taskItem.append(checkbox);
  taskItem.append(taskText);
  taskItem.append(deleteBtn);
  taskItem.append(editBtn);
  task.append(taskItem);
};
const deleteTask = (evt) => {
  const taskItem = evt.target.parentElement;
  const taskText = taskItem.querySelector("span").innerText;
  const id = Number(taskItem.dataset.id);

  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  taskItem.remove();
  updateTaskCount();

  if (tasks.length === 0 && !document.querySelector(".empty-state")) {
    const p = document.createElement("p");
    p.classList.add("empty-state");
    p.innerHTML = "No tasks yet <br> Add your first task above";

    task.append(p);
  }
};

const editTask = (evt) => {
  const taskItem = evt.target.parentElement;
  const taskText = taskItem.querySelector("span");
  const id = Number(taskItem.dataset.id);

  const currentTask = tasks.find((task) => task.id === id);

  const updatedText = prompt("Edit your task:", currentTask.text);

  if (updatedText === null) {
    return;
  }

  if (updatedText.trim() === "") {
    alert("Task cannot be empty.");
    return;
  }

  currentTask.text = updatedText.trim();

  taskText.innerText = currentTask.text;

  saveTasks();
};
const taskCompleted = (evt) => {
  const checkbox = evt.target;
  const taskItem = checkbox.parentElement;

  const taskText = taskItem.querySelector("span");

  taskText.classList.toggle("completed");
  const id = Number(taskItem.dataset.id);
  const currentTask = tasks.find((task) => task.id === id);
  if (currentTask) {
    currentTask.completed = checkbox.checked;
  }
  saveTasks();
  updateTaskCount();
};

const updateTaskCount = () => {
  const completed = tasks.filter((task) => task.completed).length;

  totalTask.innerText = `Tasks: ${tasks.length}`;
  completedTask.innerText = `Completed: ${completed}`;
};

const saveTasks = () => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

const loadTasks = () => {
  const savedTasks = localStorage.getItem("tasks");

  if (!savedTasks) return;

  tasks = JSON.parse(savedTasks);
  if (tasks.length > 0 && emptyState) {
    emptyState.remove();
  }
  tasks.forEach((taskObj) => {
    createTask(taskObj);
  });

  updateTaskCount();
};

loadTasks();


function renderTasks(tasksToRender) {

    task.innerHTML = "";

    if (tasksToRender.length === 0) {

        const p = document.createElement("p");

        p.classList.add("empty-state");

        p.innerHTML = `
        No tasks yet <br>
        Add your first task above
        `;

        task.append(p);

    } else {

        tasksToRender.forEach(taskObj => {

            createTask(taskObj);

        });

    }

    updateTaskCount();

}

allBtn.addEventListener("click", () => {
    renderTasks(tasks);
});
activeBtn.addEventListener("click", () =>{
const filteredTasks =tasks.filter(task => !task.completed)
renderTasks(filteredTasks)
});
completedBtn.addEventListener("click",() =>{
const filteredTasks =tasks.filter(task => task.completed)
renderTasks(filteredTasks)
});