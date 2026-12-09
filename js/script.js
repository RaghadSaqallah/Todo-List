const deleteModal = document.getElementById("delete-modal");
const cancelDeleteBtn = document.getElementById("cancel-delete-btn");
const confirmDeleteBtn = document.getElementById("confirm-delete-btn");

const editModal = document.getElementById("edit-modal");
const editTaskInput = document.getElementById("edit-task-input");
const cancelEditBtn = document.getElementById("cancel-edit-btn");
const saveEditBtn = document.getElementById("save-edit-btn");

const themeBtn = document.getElementById("them-btn");
const themeIcon = themeBtn.querySelector("i");
const mainCard = document.querySelector("main > div");
const todoTitle = document.querySelector("header p");
const deleteModalCard = deleteModal.querySelector("div");
const deleteModalTitle = deleteModal.querySelector("h3");
const deleteModalText = deleteModal.querySelector("p");
const editModalCard = editModal.querySelector("div");
const editModalTitle = editModal.querySelector("h3");

let isDark = false;
let pendingDeleteIndex = null;
let editingIndex = null;

// العناصر الأساسية
const tasks = document.querySelector("#tasks");
const addBtn = document.querySelector("#add-btn");
const newTask = document.querySelector("#new-task");
let checkBox = document.querySelector("#check-box");

let tasksArray = [
    {
        "title": "read a book",
        "date": "10/9/2026",
        "isDone": null
    },
    {
        "title": "finish a course",
        "date": "10/9/2026",
        "isDone": null
    }
];

function readLocalStorage() {
    tasksArray = JSON.parse(localStorage.getItem("tasks")) ?? [];
}

readLocalStorage();
// Dark Theme
function applyTheme(dark) {
    isDark = dark;
    localStorage.setItem("theme", dark ? "dark" : "light");   // السطر الجديد

    // خلفية الصفحة
    document.body.classList.toggle("bg-[#e1cfff]", !dark);
    document.body.classList.toggle("bg-[#14111d]", dark);

    // الكرت الرئيسي
    mainCard.classList.toggle("bg-white", !dark);
    mainCard.classList.toggle("bg-[#1f1b2e]", dark);
    mainCard.classList.toggle("border", dark);
    mainCard.classList.toggle("border-primary/25", dark);

    // عنوان TODO LIST
    todoTitle.classList.toggle("text-[#5b3a96]", !dark);
    todoTitle.classList.toggle("text-[#d6bcff]", dark);

    // حقل إضافة مهمة جديدة
    newTask.classList.toggle("bg-white", !dark);
    newTask.classList.toggle("bg-[#161322]", dark);
    newTask.classList.toggle("text-white", dark);
    newTask.classList.toggle("placeholder:text-zinc-400", dark);

    // نافذة الحذف
    deleteModalCard.classList.toggle("bg-white", !dark);
    deleteModalCard.classList.toggle("bg-[#1f1b2e]", dark);
    deleteModalTitle.classList.toggle("text-primary", !dark);
    deleteModalTitle.classList.toggle("text-[#d6bcff]", dark);
    deleteModalText.classList.toggle("text-[#231f2e]/80", !dark);
    deleteModalText.classList.toggle("text-zinc-300", dark);

    // نافذة التعديل
    editModalCard.classList.toggle("bg-white", !dark);
    editModalCard.classList.toggle("bg-[#1f1b2e]", dark);
    editModalTitle.classList.toggle("text-primary", !dark);
    editModalTitle.classList.toggle("text-[#d6bcff]", dark);

    editTaskInput.classList.toggle("bg-white", !dark);
    editTaskInput.classList.toggle("bg-[#161322]", dark);
    editTaskInput.classList.toggle("text-white", dark);

    // أيقونة الزر (قمر / شمس)
    themeIcon.classList.toggle("fa-moon", !dark);
    themeIcon.classList.toggle("fa-sun", dark);

    // إعادة رسم المهام لتطبيق ألوان النصوص في الوضع الداكن
    fillTasksArray();
}

themeBtn.addEventListener("click", () => {
    applyTheme(!isDark);
});

if (localStorage.getItem("theme") === "dark") {
    applyTheme(true);
}

// عرض المهام
function fillTasksArray() {
    tasks.innerHTML = "";
    let index = 0;
    const titleColor = isDark ? "text-zinc-100" : "text-text";
    if (tasksArray.length === 0) {
        const emptyIconColor = isDark ? "text-[#d6bcff]" : "text-primary";
        const emptyTitleColor = isDark ? "text-zinc-100" : "text-text";
        tasks.innerHTML = `
        <div class="flex flex-col items-center justify-center gap-3 py-10 text-center">
            <i class="fa-solid fa-clipboard-list fa-4x ${emptyIconColor} opacity-60"></i>
            <h3 class="text-2xl font-semibold ${emptyTitleColor}">No tasks yet</h3>
            <p class="text-zinc-400">Add your first task using the field below</p>
        </div>
        `;
        return;
    }


    for (let task of tasksArray) {
        let content = `
                <div class="flex justify-between items-start gap-3 border-b border-primary/20 pb-4 last:border-b-0 min-w-0">
                    <div class="flex flex-col gap-2 min-w-0 flex-1">
                        <div class="flex items-center gap-3 min-w-0">
                            <input type="checkbox" ${task.isDone ? "checked" : ""} onchange="toggleTaskDone(${index},this.checked)" class="w-5 h-5 shrink-0 rounded-sm accent-primary border-primary">
                            <p class="text-base  md:text-xl min-w-0 flex-1 wrap-anywhere ${titleColor} ${task.isDone ? "line-through opacity-60" : ""}" dir="auto ">${task.title}</p>
                        </div>
                        <div>
                            <p class="text-zinc-400">${task.date}</p>
                        </div>
                    </div>
                    <div class="flex justify-center gap-3 shrink-0">
                        <button class="cursor-pointer hover:scale-125 transition-all duration-500"
                            type="button" onclick="editTask(${index})">
                            <i class="fa-regular fa-pen-to-square text-primary"></i>
                        </button>
                        <button class="cursor-pointer hover:scale-125 transition-all duration-500"
                            type="button" onclick="deleteTask(${index})">
                            <i class="fa-solid fa-trash-can text-primary"></i>
                        </button>
                    </div>
                </div>
`;
        tasks.innerHTML += content;
        index++;
    }
}
fillTasksArray();

// إضافة مهمة جديدة
addBtn.addEventListener("click", () => {
    addNewTask();
});

function addNewTask() {
    const newTitle = newTask.value.trim();
    if (!newTitle) return;

    const now = new Date();
    const date = now.getDate() + "/" + (now.getMonth() + 1) + "/" + now.getFullYear();

    tasksArray.push({
        "title": newTitle,
        "date": date,
        "isDone": false
    });
    writeToLocalStorage()
    fillTasksArray();
    newTask.value = "";

}

newTask.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addNewTask();
    }
})


// الحذف
function deleteTask(index) {
    pendingDeleteIndex = index;
    deleteModal.classList.remove("hidden");
    deleteModal.classList.add("flex");
}

function closeDeleteModal() {
    pendingDeleteIndex = null;
    deleteModal.classList.add("hidden");
    deleteModal.classList.remove("flex");
}

confirmDeleteBtn.addEventListener("click", () => {
    if (pendingDeleteIndex !== null) {
        tasksArray.splice(pendingDeleteIndex, 1);
        writeToLocalStorage()
        fillTasksArray();
    }
    closeDeleteModal();
});

cancelDeleteBtn.addEventListener("click", closeDeleteModal);

deleteModal.addEventListener("click", (e) => {
    if (e.target === deleteModal) {
        closeDeleteModal();
    }
});

// التعديل
function toggleEditModal(isOpen) {
    editModal.classList.toggle("hidden", !isOpen);
    editModal.classList.toggle("flex", isOpen);

    if (isOpen) {
        editTaskInput.focus();
    } else {
        editingIndex = null;
        editTaskInput.value = "";
    }
}

function editTask(index) {
    editingIndex = index;
    editTaskInput.value = tasksArray[index].title;
    toggleEditModal(true);
}

function confirmEditTask() {
    if (editingIndex === null) return;

    const updatedTitle = editTaskInput.value.trim();
    if (!updatedTitle) return;

    tasksArray[editingIndex].title = updatedTitle;
    writeToLocalStorage()
    toggleEditModal(false);
    fillTasksArray();
}

saveEditBtn.addEventListener("click", confirmEditTask);

editTaskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        confirmEditTask();
    }
});

cancelEditBtn.addEventListener("click", () => toggleEditModal(false));

editModal.addEventListener("click", (e) => {
    if (e.target === editModal) {
        toggleEditModal(false);
    }
});


function toggleTaskDone(index, checked) {
    tasksArray[index].isDone = checked;
    writeToLocalStorage();
    fillTasksArray();
}

function writeToLocalStorage() {
    let taskArrayString = JSON.stringify(tasksArray);
    localStorage.setItem("tasks", taskArrayString)
}

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js");
}