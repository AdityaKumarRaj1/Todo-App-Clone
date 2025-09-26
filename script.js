const item = document.querySelector("#item");
const todobox = document.querySelector("#todobox");

let tasks = JSON.parse(localStorage.getItem("tasks")) || []; 
let activeFilter = "All";

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
// edited file

function renderTasks() {
  todobox.innerHTML = "";

  tasks.forEach((t, index) => {
    if (activeFilter === "All") {
      addToDo(t.title, t.description, t.done, t.date, index, t.category);
    } 
    else if (activeFilter === "Completed" && t.done) {
      addToDo(t.title, t.description, t.done, t.date, index, t.category);
    } 
    else if (activeFilter === t.category) {
      // ✅ Show tasks in their category regardless of done/undone
      addToDo(t.title, t.description, t.done, t.date, index, t.category);
    }
  });
}


function getToday() {
  const today = new Date();
  return today.toISOString().split("T")[0]; 
}


function getCategoryIcon(category, done) {
  if (done) return '<i class="fa-solid fa-circle-check"></i>';
  switch (category) {
    case "Personal": return '<i class="fa-solid fa-user"></i>';
    case "Work": return '<i class="fa-solid fa-briefcase"></i>';
    case "List of books": return '<i class="fa-solid fa-book-open"></i>';
    case "Road trip list": return '<i class="fa-solid fa-car"></i>';
    case "Diet": return '<i class="fa-solid fa-dumbbell"></i>';
    default: return "";
  }
}


item.addEventListener("keyup", function (event) {
  if (event.key === "Enter") {
    if (this.value.trim() !== "") {
      if (tasks.length < 10) {
        tasks.push({ 
          title: this.value.trim(), 
          description: "", 
          done: false, 
          date: getToday(),
          category: "" 
        }); 
        saveTasks();
        renderTasks();
        this.value = "";
      } else {
        alert("❌ You can only add 10 tasks at a time!");
      }
    }
  }
});


const addToDo = (title, description, done = false, date = "", index, category = "") => {
  const listItem = document.createElement("li");
  listItem.innerHTML = `
    <div class="task-header">
      <input type="checkbox" class="done-check" ${done ? "checked" : ""}>
      <span class="task-icon">${getCategoryIcon(category, done)}</span>
      <span class="task-text">${title}</span>
      <input type="date" class="time-date" value="${date || getToday()}">
      <i class="fa-solid fa-pen-to-square editBtn"></i>
      <i class="fa-solid fa-xmark deleteBtn"></i>
    </div>
    <p class="task-desc" style="display:none;">${description}</p>
  `;

  const taskText = listItem.querySelector(".task-text");


  taskText.addEventListener("click", () => {
    document.getElementById("viewTitle").textContent = title;
    document.getElementById("viewDesc").textContent = description || "No description available.";
    document.getElementById("viewModal").classList.add("open");
  });

  
  listItem.querySelector(".done-check").addEventListener("change", function () {
    tasks[index].done = this.checked;
    saveTasks();
    renderTasks();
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
    editModal.querySelector(".cat-option").value = tasks[index].category || "Category";
    editModal.classList.add("open");
  });

 
  listItem.querySelector(".time-date").addEventListener("change", function () {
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
  const categoryInput = document.querySelector(".modal .cat-option");

  const title = titleInput.value.trim();
  const description = descInput.value.trim();
  const date = dateInput.value || getToday();
  const category = categoryInput.value;

  if (title) {
    if (tasks.length < 10) {
      tasks.push({ title, description, done: false, date, category });
      saveTasks();
      renderTasks();

      titleInput.value = "";
      descInput.value = "";
      dateInput.value = getToday();
      categoryInput.value = "Category";
      modal.classList.remove("open");
    } else {
      alert("❌ You can only add 10 tasks at a time!");
    }
  } else {
    alert("⚠ Please enter a title!");
  }
});


const viewModal = document.getElementById("viewModal");
document.getElementById("closeView").addEventListener("click", () => {
  viewModal.classList.remove("open");
});

const editModal = document.getElementById("editModal");
const closeEdit = document.getElementById("closeEdit");
const saveEdit = document.getElementById("saveEdit");
const editTitle = document.getElementById("editTitle");
const editDesc = document.getElementById("editDesc");
const editDate = document.getElementById("editDate");

let editIndex = null;

closeEdit.addEventListener("click", () => editModal.classList.remove("open"));

saveEdit.addEventListener("click", () => {
  if (editIndex !== null) {
    tasks[editIndex].title = editTitle.value.trim();
    tasks[editIndex].description = editDesc.value.trim();
    tasks[editIndex].date = editDate.value || getToday();
    tasks[editIndex].category = editModal.querySelector(".cat-option").value;
    saveTasks();
    renderTasks();
    editModal.classList.remove("open");
  }
});


window.addEventListener("click", (e) => {
  if (e.target === editModal) editModal.classList.remove("open");
  if (e.target === modal) modal.classList.remove("open");
  if (e.target === viewModal) viewModal.classList.remove("open");
});


document.getElementById("filterAll").addEventListener("click", () => { activeFilter = "All"; renderTasks(); });
document.getElementById("filterWork").addEventListener("click", () => { activeFilter = "Work"; renderTasks(); });
document.getElementById("filterPersonal").addEventListener("click", () => { activeFilter = "Personal"; renderTasks(); });
document.getElementById("filterDiet").addEventListener("click", () => { activeFilter = "Diet"; renderTasks(); });
document.getElementById("filterBooks").addEventListener("click", () => { activeFilter = "List of books"; renderTasks(); });
document.getElementById("filterTrip").addEventListener("click", () => { activeFilter = "Road trip list"; renderTasks(); });
document.getElementById("filterCompleted").addEventListener("click", () => {
  activeFilter = "Completed";
  renderTasks();
});


function renderTasks() {
  todobox.innerHTML = "";
  tasks.forEach((t, index) => {
    if (
      activeFilter === "All" ||
      (activeFilter === "Completed" && t.done) ||
      (t.category === activeFilter && !t.done)
    ) {
      addToDo(t.title, t.description, t.done, t.date, index, t.category);
    }
  });
}
renderTasks();
