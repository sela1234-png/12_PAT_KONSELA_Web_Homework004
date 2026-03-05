let showContent = document.querySelector("#show-addContent");
let btnShow = document.querySelector("#btn-add-show");
let btnHide = document.querySelector("#hide-content");
let btnAddInfo = document.querySelector("#btn-add-info");
let infoContainer = document.querySelector("#all-information-container");
let inputTask = document.querySelector("#task");
let priorityBtn = document.querySelectorAll(".priority-btn");
let statusBtn = document.querySelectorAll(".statusBtn");

const deleteModal = document.querySelector("#delete-modal");
const confirmDeleteBtn = document.querySelector("#confirm-delete");
const cancelDeleteBtn = document.querySelector("#cancel-delete");

let selectPriority = "";
let priorityColorClass = "";
let selectStatus = "";
let isEditing = false;
let editElement = null;
let itemToDelete = null;

showContent.style.display = "none";

btnShow.addEventListener("click", () => {
    isEditing = false;
    btnAddInfo.value = "Add";
    inputTask.value = "";
    priorityBtn.forEach(b => b.classList.remove('bg-red-600', 'bg-orange-500', 'bg-green-500', 'text-white'));
    statusBtn.forEach(b => b.classList.remove('bg-blue-600', 'text-white'));
    selectPriority = "";
    selectStatus = "";
    showContent.style.display = "flex";
});

btnHide.addEventListener("click", () => showContent.style.display = "none");

priorityBtn.forEach(btn => {
    btn.addEventListener("click", function () {
        priorityBtn.forEach(b => b.classList.remove('bg-red-600', 'bg-orange-500', 'bg-green-500', 'text-white'));
        selectPriority = this.value;
        this.classList.add('text-white');
        if (selectPriority === "High") {
            this.classList.add('bg-red-600');
            priorityColorClass = "text-red-500";
        } else if (selectPriority === "meduim") {
            this.classList.add('bg-orange-500');
            priorityColorClass = "text-orange-500";
        } else if (selectPriority === "Low") {
            this.classList.add('bg-green-500');
            priorityColorClass = "text-green-500";
        }
    });
});

statusBtn.forEach(btn => {
    btn.addEventListener("click", function () {
        statusBtn.forEach(b => b.classList.remove('bg-blue-600', 'text-white'));
        selectStatus = this.value;
        this.classList.add('bg-blue-600', 'text-white');
    });
});

btnAddInfo.addEventListener("click", function () {
    if (inputTask.value.trim() === "" || selectPriority === "" || selectStatus === "") {
        alert("Please fill all fields");
        return;
    }

    if (isEditing && editElement) {
        editElement.querySelector(".t-name").innerHTML = inputTask.value;
        let pDisp = editElement.querySelector(".t-priority");
        pDisp.innerHTML = selectPriority;
        pDisp.className = `t-priority font-bold text-xl ${priorityColorClass}`;
        editElement.querySelector(".t-status").innerHTML = selectStatus;
        isEditing = false;
        editElement = null;
    } else {
        infoContainer.innerHTML += `
        <div class="task-item w-full h-20 rounded-2xl shadow-2xl bg-white my-5 flex justify-between items-center p-10 mb-10">
            <div class="t-name w-[28%] font-bold text-xl">${inputTask.value}</div>
            <div class="t-priority font-bold text-xl ${priorityColorClass}">${selectPriority}</div>
            <div class="t-status font-bold text-xl">${selectStatus}</div>
            <div class="font-bold text-xl flex gap-3">
                <button class="edit-btn text-blue-600"><i class="fa-solid fa-pen-to-square"></i></button>
                <button class="delete-btn text-red-600"><i class="fa-solid fa-trash"></i></button>
            </div> 
        </div>`;
    }
    showContent.style.display = "none";
});

infoContainer.addEventListener("click", function (e) {
    const item = e.target.closest(".task-item");
    if (!item) return;

    if (e.target.closest(".delete-btn")) {
        itemToDelete = item;
        deleteModal.classList.remove("hidden");
    }

    if (e.target.closest(".edit-btn")) {
        isEditing = true;
        editElement = item;
        inputTask.value = item.querySelector(".t-name").innerHTML;
        selectPriority = item.querySelector(".t-priority").innerHTML;
        selectStatus = item.querySelector(".t-status").innerHTML;
        btnAddInfo.value = "Update";
        showContent.style.display = "flex";
    }
});

confirmDeleteBtn.addEventListener("click", () => {
    if (itemToDelete) {
        itemToDelete.remove();
        itemToDelete = null;
    }
    deleteModal.classList.add("hidden");
});

cancelDeleteBtn.addEventListener("click", () => {
    itemToDelete = null;
    deleteModal.classList.add("hidden");
});