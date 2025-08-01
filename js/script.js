window.onload = function () {
  loadTasks();
  loadTheme();

  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
    });
  }
};

function addTask() {
  const taskInput = document.getElementById("task-input");
  const dateInput = document.getElementById("task-date");
  const timeInput = document.getElementById("task-time");
  const alarmInput = document.getElementById("task-alarm");

  const taskText = taskInput.value.trim();
  const date = dateInput.value;
  const time = timeInput.value;
  const alarm = alarmInput.checked;

  if (!taskText || !date || !time) {
    alert("Please fill all fields.");
    return;
  }

  const day = new Date(date).toLocaleDateString(undefined, { weekday: 'long' });

  const task = {
    text: taskText,
    date,
    time,
    day,
    completed: false,
    alarm
  };

  const tasks = getTasks();
  tasks.push(task);
  saveTasks(tasks);
  renderTasks();

  // clear fields
  taskInput.value = "";
  dateInput.value = "";
  timeInput.value = "";
  alarmInput.checked = false;
}

function getTasks() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  renderTasks();
}

function renderTasks() {
  const taskList = document.getElementById("task-list");
  taskList.innerHTML = "";

  const tasks = getTasks();
  const now = new Date();

  tasks.forEach((task, index) => {
    const taskTime = new Date(`${task.date}T${task.time}`);
    const li = document.createElement("li");

    li.innerHTML = `
      <div>
        <strong>${task.text}</strong><br/>
        <small>${task.day}, ${task.date} at ${task.time}</small>
      </div>
    `;

    if (task.completed) li.classList.add("completed");

    li.addEventListener("click", () => {
      task.completed = !task.completed;
      saveTasks(tasks);
      renderTasks();
    });

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "delete";
    delBtn.onclick = (e) => {
      e.stopPropagation();
      tasks.splice(index, 1);
      saveTasks(tasks);
      renderTasks();
    };

    li.appendChild(delBtn);
    taskList.appendChild(li);

    // alarm
    if (task.alarm && !task.completed) {
      const msUntilAlarm = taskTime.getTime() - now.getTime();
      if (msUntilAlarm > 0 && msUntilAlarm < 86400000) {
        setTimeout(() => {
          alert(`🔔 Reminder: ${task.text} at ${task.time} on ${task.day}`);
        }, msUntilAlarm);
      }
    }
  });
}

function loadTheme() {
  const theme = localStorage.getItem("theme");
  if (theme === "dark") {
    document.body.classList.add("dark");
  }
}
