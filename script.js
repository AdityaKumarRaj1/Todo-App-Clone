const item = document.querySelector("#item");
const todobox = document.querySelector("#todobox");

let tasks = JSON.parse(localStorage.getItem("tasks")) || []; 

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  todobox.innerHTML = "";
  tasks.forEach((t, index) => addToDo(t.title, t.description, t.done, t.date, index));
}

function getToday() {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}
item.addEventListener("keyup", function (event) {
  if (event.key === "Enter") {
    if (this.value.trim() !== "") {
      if (todobox.children.length < 10) {
        tasks.push({ title: this.value.trim(), description: "", done: false, date: getToday() }); // 🔹 auto date
        saveTasks();
        renderTasks();

        this.value = "";
      } else {
        alert("❌ You can only add 10 tasks at a time!");
      }
    }
  }
});

const addToDo = (title, description, done = false, date = "", index) => {
  const listItem = document.createElement("li");

  listItem.innerHTML = `
    <div class="task-header">
      <input type="checkbox" class="done-check">
      <span class="task-text">${title}</span>
      <input type="date" class="time-date" value="${date || getToday()}">
      <i class="fa-solid fa-pen-to-square editBtn"></i>
      <i class="fa-solid fa-xmark deleteBtn"></i>
    </div>
    <p class="task-desc" style="display:none;">${description}</p>
  `;

  const taskText = listItem.querySelector(".task-text");

  taskText.addEventListener("click", () => {
    const viewTitle = document.getElementById("viewTitle");
    const viewDesc = document.getElementById("viewDesc");

    viewTitle.textContent = title;
    viewDesc.textContent = description || "No description available.";

    document.getElementById("viewModal").classList.add("open");
  });

  listItem.querySelector(".done-check").addEventListener("change", function () {
    if (this.checked) {
      listItem.classList.add("done");
      todobox.appendChild(listItem);
    } else {
      listItem.classList.remove("done");
      todobox.insertBefore(listItem, todobox.firstChild);
    }
  });

  listItem.querySelector(".deleteBtn").addEventListener("click", function () {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
  });

   listItem.querySelector(".editBtn").addEventListener("click", function () {
    editIndex = index;
    editTitle.value = tasks[index].title;
    editDesc.value = tasks[index].description;
    editDate.value = tasks[index].date || getToday();
    editModal.classList.add("open");
  });

  const dateInput = listItem.querySelector(".time-date");
  dateInput.addEventListener("change", function () {
    tasks[index].date = this.value;
    saveTasks();
  });

  todobox.appendChild(listItem);
};

const openBtn = document.getElementById("openmodal");
const closeBtn = document.getElementById("closemodal");
const modal = document.getElementById("modal");
const nextBtn = document.getElementById("nextmodal");

openBtn.addEventListener("click", () => {
  modal.classList.add("open");

  const modalDate = document.querySelector(".modal .date-time");
  if (modalDate) modalDate.value = getToday();
});
closeBtn.addEventListener("click", () => modal.classList.remove("open"));

nextBtn.addEventListener("click", () => {
  const titleInput = document.querySelector(".modal input[placeholder='Give your tittle name']");
  const descInput = document.querySelector(".modal .textarea");
  const dateInput = document.querySelector(".modal .date-time");

  const title = titleInput.value.trim();
  const description = descInput.value.trim();
  const date = dateInput.value || getToday(); // 🔹 fallback today

  if (title) {
    tasks.push({ title, description, done: false, date });
    saveTasks();
    renderTasks();

    titleInput.value = "";
    descInput.value = "";
    dateInput.value = getToday(); // reset to today for next
    modal.classList.remove("open");
  } else {
    alert("⚠ Please enter a title!");
  }
});

const viewModal = document.getElementById("viewModal");
const closeViewBtn = document.getElementById("closeView");

closeViewBtn.addEventListener("click", () => {
  viewModal.classList.remove("open");
});
const editModal = document.getElementById("editModal");
const closeEdit = document.getElementById("closeEdit");
const saveEdit = document.getElementById("saveEdit");
const editTitle = document.getElementById("editTitle");
const editDesc = document.getElementById("editDesc");
const editDate = document.getElementById("editDate");

let editIndex = null;

// Close edit modal
closeEdit.addEventListener("click", () => {
  editModal.classList.remove("open");
});

// Save edits
saveEdit.addEventListener("click", () => {
  if (editIndex !== null) {
    tasks[editIndex].title = editTitle.value.trim();
    tasks[editIndex].description = editDesc.value.trim();
    tasks[editIndex].date = editDate.value || getToday();
    saveTasks();
    renderTasks();
    editModal.classList.remove("open");
  }
});

// Close when clicking outside modal
window.addEventListener("click", (e) => {
  if (e.target === editModal) editModal.classList.remove("open");
  if (e.target === modal) modal.classList.remove("open");
  if (e.target === viewModal) viewModal.classList.remove("open");
});

renderTasks();
