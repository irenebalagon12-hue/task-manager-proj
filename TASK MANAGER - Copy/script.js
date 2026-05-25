/* =========================
   TASK MANAGER
========================= */

let tasks = [];

let completedTasks = [];

/* =========================
   AUTO PRIORITY
========================= */

function getPriority(dueDate){

  const now = new Date();

  const due = new Date(dueDate);

  const diff = due - now;

  const hours =
  diff / (1000 * 60 * 60);

  if(hours <= 24){

    return "High";
  }

  else if(hours <= 72){

    return "Medium";
  }

  else{

    return "Low";
  }
}

/* =========================
   ADD TASK
========================= */

function addTask(){

  const taskName =
  document
  .getElementById("taskName")
  .value
  .trim();

  const dueDate =
  document
  .getElementById("dueDate")
  .value;

  if(taskName === "" || dueDate === ""){

    showMessage(
      "Please fill all fields",
      "red"
    );

    return;
  }

  const duplicate =
  tasks.some(task =>

    task.taskName
    .toLowerCase() ===
    taskName.toLowerCase()
  );

  if(duplicate){

    showMessage(
      "Task already exists",
      "orange"
    );

    return;
  }

  const priority =
  getPriority(dueDate);

  tasks.push({

    taskName,

    dueDate,

    priority,

    status:"Pending"
  });

  sortTasks();

  showMessage(
    "Task Added Successfully",
    "#00ff88"
  );

  clearForm();

  displayTasks();

  showReminder();
}

/* =========================
   SORT TASKS
========================= */

function sortTasks(){

  tasks.sort((a,b)=>

    new Date(a.dueDate)
    -
    new Date(b.dueDate)
  );
}

/* =========================
   DISPLAY TASKS
========================= */

function displayTasks(filteredTasks = tasks){

  const table =
  document.getElementById("taskTable");

  table.innerHTML = "";

  filteredTasks.forEach((task,index)=>{

    table.innerHTML += `

      <tr>

        <td>
          ${task.taskName}
        </td>

        <td>
          ${task.priority}
        </td>

        <td>
          ${new Date(task.dueDate).toLocaleString()}
        </td>

        <td>
          ${task.status}
        </td>

        <td>

          <button
            class="edit-btn"
            onclick="editTask(${index})"
          >
            Edit
          </button>

          <br><br>

          <button
            class="complete-btn"
            onclick="completeTask(${index})"
          >
            Complete
          </button>

          <br><br>

          <button
            class="delete-btn"
            onclick="deleteTask(${index})"
          >
            Delete
          </button>

        </td>

      </tr>
    `;
  });

  displayStorage();
}

/* =========================
   EDIT TASK
========================= */

function editTask(index){

  document
  .getElementById("taskName")
  .value =
  tasks[index].taskName;

  document
  .getElementById("dueDate")
  .value =
  tasks[index].dueDate;

  document
  .getElementById("editIndex")
  .value =
  index;

  showMessage(
    "Editing Task",
    "#00ff88"
  );
}

/* =========================
   UPDATE TASK
========================= */

function updateTask(){

  const index =
  document
  .getElementById("editIndex")
  .value;

  if(index === ""){

    showMessage(
      "Select a task first",
      "orange"
    );

    return;
  }

  const taskName =
  document
  .getElementById("taskName")
  .value
  .trim();

  const dueDate =
  document
  .getElementById("dueDate")
  .value;

  if(taskName === "" || dueDate === ""){

    showMessage(
      "Please fill all fields",
      "red"
    );

    return;
  }

  tasks[index].taskName =
  taskName;

  tasks[index].dueDate =
  dueDate;

  tasks[index].priority =
  getPriority(dueDate);

  sortTasks();

  showMessage(
    "Task Updated",
    "#00ff88"
  );

  clearForm();

  displayTasks();

  showReminder();
}

/* =========================
   DELETE TASK
========================= */

function deleteTask(index){

  tasks.splice(index,1);

  showMessage(
    "Task Deleted",
    "red"
  );

  displayTasks();

  showReminder();
}

/* =========================
   COMPLETE TASK
========================= */

function completeTask(index){

  tasks[index].status =
  "Completed";

  completedTasks.push(tasks[index]);

  tasks.splice(index,1);

  showMotivationPopup();

  showMessage(
    "Task Completed!",
    "#00ff88"
  );

  displayTasks();

  displayStorage();

  showReminder();
}

/* =========================
   MOTIVATION POPUP
========================= */

function showMotivationPopup(){

  const messages = [

    "🔥 Great Job!",
    "🚀 Keep Going!",
    "💪 You're Productive!",
    "✅ Task Completed!",
    "🌟 Amazing Work!",
    "⚡ Stay Focused!"
  ];

  const randomMessage =
  messages[
    Math.floor(
      Math.random() * messages.length
    )
  ];

  const popup =
  document.createElement("div");

  popup.innerHTML =
  randomMessage;

  popup.style.position = "fixed";

  popup.style.top = "50%";

  popup.style.left = "50%";

  popup.style.transform =
  "translate(-50%, -50%)";

  popup.style.padding =
  "25px 40px";

  popup.style.background =
  "rgba(0,0,0,0.9)";

  popup.style.border =
  "2px solid #00ff88";

  popup.style.borderRadius =
  "20px";

  popup.style.color =
  "#00ff88";

  popup.style.fontSize =
  "2rem";

  popup.style.fontWeight =
  "bold";

  popup.style.zIndex =
  "9999";

  popup.style.animation =
  "popAnim 0.4s ease";

  document.body.appendChild(popup);

  setTimeout(()=>{

    popup.remove();

  },2000);
}

/* =========================
   STORAGE
========================= */

function displayStorage(){

  const storageTable =
  document.getElementById("storageTable");

  storageTable.innerHTML = "";

  completedTasks.forEach(task=>{

    storageTable.innerHTML += `

      <tr>

        <td>
          ${task.taskName}
        </td>

        <td>
          ${task.priority}
        </td>

        <td>
          ${new Date(task.dueDate).toLocaleString()}
        </td>

      </tr>
    `;
  });
}

/* =========================
   SEARCH
========================= */

function searchTask(){

  const keyword =
  document
  .getElementById("searchInput")
  .value
  .toLowerCase();

  const filtered =
  tasks.filter(task=>

    task.taskName
    .toLowerCase()
    .includes(keyword)
  );

  displayTasks(filtered);
}

/* =========================
   FILTER
========================= */

function filterPriority(priority){

  const filtered =
  tasks.filter(task=>

    task.priority === priority
  );

  displayTasks(filtered);
}

/* =========================
   REMINDER
========================= */

function showReminder(){

  document
  .getElementById("reminderBox")
  .style.display = "block";

  document
  .getElementById("storageBox")
  .style.display = "none";

  const reminderList =
  document.getElementById("reminderList");

  reminderList.innerHTML = "";

  const now = new Date();

  tasks.forEach(task=>{

    const due =
    new Date(task.dueDate);

    const diffMs = due - now;

    if(diffMs <= 0) return;

    const diffHours =
    diffMs / (1000 * 60 * 60);

    if(diffHours <= 53){

      const diffMins =
      Math.floor((diffMs / (1000 * 60)) % 60);

      const diffHrs =
      Math.floor(diffHours);

      reminderList.innerHTML += `

        <div class="reminder-card">

          <h3>${task.taskName}</h3>

          <p>Priority: ${task.priority}</p>

          <p>Due: ${due.toLocaleString()}</p>

          <p style="
            color:#ff4444;
            font-weight:bold;
            margin-top:10px;
          ">

            ⏳ Time Left:
            ${diffHrs} hour(s)
            and
            ${diffMins} minute(s)

          </p>

        </div>
      `;
    }
  });
}

/* =========================
   STORAGE TAB
========================= */

function showStorage(){

  document
  .getElementById("storageBox")
  .style.display = "block";

  document
  .getElementById("reminderBox")
  .style.display = "none";
}

/* =========================
   CLEAR FORM
========================= */

function clearForm(){

  document
  .getElementById("taskName")
  .value = "";

  document
  .getElementById("dueDate")
  .value = "";

  document
  .getElementById("editIndex")
  .value = "";
}

/* =========================
   MESSAGE
========================= */

function showMessage(message,color){

  const msg =
  document.getElementById("message");

  msg.innerHTML = message;

  msg.style.color = color;

  msg.style.marginBottom =
  "15px";

  msg.style.fontWeight =
  "bold";

  setTimeout(()=>{

    msg.innerHTML = "";

  },2500);
}

/* =========================
   START
========================= */

displayTasks();

showReminder();