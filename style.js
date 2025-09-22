 const taskInput = document.getElementById('taskInput');
    const taskList = document.getElementById('taskList');

    // Jab PAGE LOAD HOGA TAB TASK LOAD HONGE
    document.addEventListener("DOMContentLoaded", loadTasks);

    function addTask() {
      const taskText = taskInput.value.trim();
      if (!taskText) return alert("Please enter a task!");
      createTaskElement(taskText);
      saveTask(taskText);
      taskInput.value = "";
    }

    function createTaskElement(text, completed = false) {
      const li = document.createElement("li");
      li.innerHTML = `
        <span>${text}</span>
        <div class="actions">
          <button class="done" onclick="toggleComplete(this)">✔</button>
          <button class="edit" onclick="editTask(this)">✏</button>
          <button class="delete" onclick="deleteTask(this)">🗑</button>
        </div>
      `;
      if (completed) li.classList.add("completed");
      taskList.appendChild(li);
    }

    function toggleComplete(btn) {
      const li = btn.closest("li");
      li.classList.toggle("completed");
      updateStorage();
    }

    function editTask(btn) {
      const li = btn.closest("li");
      const currentText = li.querySelector("span").innerText;
      const newText = prompt("Edit task:", currentText);
      if (newText !== null && newText.trim() !== "") {
        li.querySelector("span").innerText = newText.trim();
        updateStorage();
      }
    }

    function deleteTask(btn) {
      btn.closest("li").remove();
      updateStorage();
    }

    function saveTask(text) {
      const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
      tasks.push({ text, completed: false });
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    function loadTasks() {
      const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
      tasks.forEach(task => createTaskElement(task.text, task.completed));
    }

    function updateStorage() {
      const tasks = [];
      document.querySelectorAll("#taskList li").forEach(li => {
        tasks.push({
          text: li.querySelector("span").innerText,
          completed: li.classList.contains("completed")
        });
      });
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }