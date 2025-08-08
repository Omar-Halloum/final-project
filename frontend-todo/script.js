const toggleModeBtn = document.getElementById("toggle-mode-btn");
const taskInput = document.getElementById("input-task");
const taskList = document.getElementById("task-list");

const editPopup = document.querySelector(".edit-popup");
const editInput = document.getElementById("edit-input");
const saveEditBtn = document.getElementById("save-edit-btn");
const cancelEditBtn = document.getElementById("cancel-edit-btn");

let taskToEdit = null;

function toggleModeBtnClick() {
    if (document.body.classList.contains("light-mode")) {
        document.body.classList.remove("light-mode");
        document.body.classList.add("dark-mode");
        toggleModeBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" 
        viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" 
        stroke-linejoin="round" class="lucide lucide-sun-icon lucide-sun"><circle cx="12" cy="12" r="4"/><path
         d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/>
         <path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/>
         <path d="m19.07 4.93-1.41 1.41"/></svg>`;
    } else {
        document.body.classList.remove("dark-mode");
        document.body.classList.add("light-mode");
        toggleModeBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" 
        fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
        stroke-linejoin="round" class="lucide lucide-moon-icon lucide-moon"><path
        d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg>`;
    }
}

function addBtnClick() {
    const task = taskInput.value.trim();
    if (task) {
        createTaskElement(task);
        taskInput.value = "";
    }
}

function createTaskElement(taskText) {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.addEventListener("change", function () {
        taskParagraph.classList.toggle("checked", checkbox.checked);
    });

    const taskParagraph = document.createElement("p");
    taskParagraph.textContent = taskText;
    taskParagraph.className = "task-text";

    const editBtn = document.createElement("button");
    editBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
        class="lucide lucide-pencil-icon">
        <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>
        <path d="m15 5 4 4"/>
    </svg>`;
    editBtn.addEventListener("click", function () {
        openEditPopup(taskParagraph);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
        class="lucide lucide-trash-icon">
        <path d="M10 11v6"/><path d="M14 11v6"/>
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/>
        <path d="M3 6h18"/>
        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
    </svg>`;
    deleteBtn.addEventListener("click", function () {
        taskList.removeChild(li);
    });

    li.appendChild(checkbox);
    li.appendChild(taskParagraph);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
}

function openEditPopup(taskElement) {
    taskToEdit = taskElement;
    editInput.value = taskElement.textContent;
    editPopup.style.display = "flex";
}

function closeEditPopup() {
    editPopup.style.display = "none";
}

function saveEdit() {
    const updatedText = editInput.value.trim();
    if (updatedText && taskToEdit) {
        taskToEdit.textContent = updatedText;
        closeEditPopup();
    }
}