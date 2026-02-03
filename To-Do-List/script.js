document.addEventListener("DOMContentLoaded", () => {
  const todoInput = document.getElementById("todo-input");
  const addTaskButton = document.getElementById("add-task-btn");
  const todoList = document.getElementById("todo-list");

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach((task) => renderTasks(task));

  todoInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTaskButton.click();
  }
});

  addTaskButton.addEventListener("click", () => {
    const taskText = todoInput.value.trim();
    if (taskText === "") return;
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };
    tasks.push(newTask);
    renderTasks(newTask);
    saveTasksToLocalStorage();
    todoInput.value = ""; // clear input
  });

  function renderTasks(task) {
    console.log(task);
    const li = document.createElement("li"); 
    li.setAttribute("data-id", task.id);
    if (task.completed) {
      li.classList.add("completed");
    }

    li.innerHTML =`
      <span class="${task.completed ? "completed" : ""}">${task.text}</span>
      <button class="delete-btn">Delete</button>`

    li.addEventListener("click", (e) => {
        if(e.target.tagName === "BUTTON") return;
        task.completed = !task.completed;
        li.classList.toggle("completed");
        saveTasksToLocalStorage(); 
    });

    li.querySelector('button').addEventListener("click", (e) => {
        e.stopPropagation(); // prevent li click event
        tasks = tasks.filter(t => t.id !== task.id);
        todoList.removeChild(li);
        saveTasksToLocalStorage();
    })
      todoList.appendChild(li)
  }

  function saveTasksToLocalStorage() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
});
