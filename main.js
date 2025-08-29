document.addEventListener("DOMContentLoaded", () => {
  const taskTitleInput = document.getElementById("taskTitleInput");
  const taskAboutInput = document.getElementById("taskAboutInput");
  const addTaskBtn = document.getElementById("addTaskBtn");
  const taskList = document.getElementById("taskList");

  const editModal = document.getElementById("editModal");
  const editTitleInput = document.getElementById("editTitleInput");
  const editAboutInput = document.getElementById("editAboutInput");
  const editCancelBtn = document.getElementById("editCancel");
  const editSaveBtn = document.getElementById("editSave");

  const deleteModal = document.getElementById("deleteModal");
  const deleteYesBtn = document.getElementById("deleteYes");
  const deleteNoBtn = document.getElementById("deleteNo");

  const sharePopup = document.getElementById("sharePopup");
  const closeShareBtn = document.getElementById("closeShare");

  let tasks = [];
  let currentEditIndex = null;
  let currentDeleteIndex = null;

  const searchInput = document.getElementById("searchInput");

  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  function loadTasks() {
    tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    renderTasks();
  }

  function renderTasks(filteredTasks = null) {
    taskList.innerHTML = "";
    const listToRender = filteredTasks || tasks;
    if (listToRender.length === 0) {
      const noTaskMsg = document.createElement("p");
      noTaskMsg.textContent = "No tasks";
      noTaskMsg.style.textAlign = "center";
      noTaskMsg.style.color = "#ff8c00";
      taskList.appendChild(noTaskMsg);
      return;
    }
    listToRender.forEach((task, index) => {
      const li = document.createElement("li");
      li.classList.add("task");

      // Checkbox for completed
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.completed;
      checkbox.classList.add("task-checkbox");
      checkbox.addEventListener("click", (e) => {
        e.stopPropagation();
        // Find the index in the main tasks array
        const realIndex = tasks.findIndex(t => t.title === task.title && t.about === task.about);
        if (realIndex !== -1) {
          tasks[realIndex].completed = checkbox.checked;
          saveTasks();
          renderTasks();
        }
      });

      const titleSpan = document.createElement("span");
      titleSpan.classList.add("text", "title");
      titleSpan.textContent = task.title;
      if (task.completed) titleSpan.classList.add("completed");

      const aboutSpan = document.createElement("span");
      aboutSpan.classList.add("text", "about");
      aboutSpan.textContent = task.about;

      // Actions container
      const actionsDiv = document.createElement("div");
      actionsDiv.classList.add("actions");

      // Edit button
      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        // Find real index for editing
        const realIndex = tasks.findIndex(t => t.title === task.title && t.about === task.about);
        if (realIndex !== -1) openEditModal(realIndex);
      });

      // Delete button
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        // Find real index for deleting
        const realIndex = tasks.findIndex(t => t.title === task.title && t.about === task.about);
        if (realIndex !== -1) openDeleteModal(realIndex);
      });

      // Share button
      const shareBtn = document.createElement("button");
      shareBtn.textContent = "Share";
      shareBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openSharePopup();
      });

      actionsDiv.appendChild(editBtn);
      actionsDiv.appendChild(deleteBtn);
      actionsDiv.appendChild(shareBtn);

      li.appendChild(checkbox);
      li.appendChild(titleSpan);
      li.appendChild(aboutSpan);
      li.appendChild(actionsDiv);

      // Toggle expanded state on click
      li.addEventListener("click", () => {
        li.classList.toggle("expanded");
      });

      // Click on task to open detail popup
      li.addEventListener("dblclick", () => {
        openTaskDetailPopup(task);
      });

      taskList.appendChild(li);
    });
  }

  function addTask(title, about) {
    if (!title || title.trim() === "") return;
    tasks.push({ title: title.trim(), about: about.trim(), completed: false });
    saveTasks();
    renderTasks();
  }

  addTaskBtn.addEventListener("click", () => {
    if (taskTitleInput.value.trim() !== "") {
      addTask(taskTitleInput.value.trim(), taskAboutInput.value.trim());
      taskTitleInput.value = "";
      taskAboutInput.value = "";
    }
  });

  taskTitleInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter" && taskTitleInput.value.trim() !== "") {
      addTask(taskTitleInput.value.trim(), taskAboutInput.value.trim());
      taskTitleInput.value = "";
      taskAboutInput.value = "";
    }
  });

  taskAboutInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter" && taskTitleInput.value.trim() !== "") {
      addTask(taskTitleInput.value.trim(), taskAboutInput.value.trim());
      taskTitleInput.value = "";
      taskAboutInput.value = "";
    }
  });

  function openEditModal(index) {
    currentEditIndex = index;
    editTitleInput.value = tasks[index].title;
    editAboutInput.value = tasks[index].about;
    editModal.style.display = "flex";
  }

  function closeEditModal() {
    editModal.style.display = "none";
    currentEditIndex = null;
  }

  editCancelBtn.addEventListener("click", () => {
    closeEditModal();
  });

  editSaveBtn.addEventListener("click", () => {
    if (currentEditIndex !== null) {
      tasks[currentEditIndex].title = editTitleInput.value.trim();
      tasks[currentEditIndex].about = editAboutInput.value.trim();
      saveTasks();
      renderTasks();
      closeEditModal();
    }
  });

  function openDeleteModal(index) {
    currentDeleteIndex = index;
    deleteModal.style.display = "flex";
  }

  function closeDeleteModal() {
    deleteModal.style.display = "none";
    currentDeleteIndex = null;
  }

  deleteYesBtn.addEventListener("click", () => {
    if (currentDeleteIndex !== null) {
      tasks.splice(currentDeleteIndex, 1);
      saveTasks();
      renderTasks();
      closeDeleteModal();
    }
  });

  deleteNoBtn.addEventListener("click", () => {
    closeDeleteModal();
  });

  function openSharePopup() {
    sharePopup.classList.remove("hidden");
  }

  function closeSharePopup() {
    sharePopup.classList.add("hidden");
  }

  closeShareBtn.addEventListener("click", () => {
    closeSharePopup();
  });

  // Event klik icon Copy
  document.querySelector("#sharePopup .share-icons").addEventListener("click", (e) => {
    if (e.target.closest("[data-icon='solar:copy-bold']")) {
      navigator.clipboard.writeText(window.location.href).then(() => {
        alert("Link berhasil disalin!");
      });
    }
  });

  // Task Detail Popup elements
  const taskDetailPopup = document.getElementById("taskDetailPopup");
  const detailTitle = document.getElementById("detailTitle");
  const detailAbout = document.getElementById("detailAbout");
  const closeTaskDetailBtn = document.getElementById("closeTaskDetail");

  function openTaskDetailPopup(task) {
    detailTitle.textContent = "Title: " + task.title;
    detailAbout.textContent = "About: " + task.about;
    taskDetailPopup.classList.remove("hidden");
  }

  function closeTaskDetailPopup() {
    taskDetailPopup.classList.add("hidden");
  }

  closeTaskDetailBtn.addEventListener("click", () => {
    closeTaskDetailPopup();
  });

  // Search input event
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    if (query.trim() === "") {
      renderTasks();
    } else {
      const filtered = tasks.filter(task =>
        task.title.toLowerCase().includes(query) ||
        task.about.toLowerCase().includes(query)
      );
      renderTasks(filtered);
    }
  });

  loadTasks();
});
