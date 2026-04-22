const button = document.getElementById("addTaskBtn");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");
const temp = document.getElementById("taskTemplate");

button.addEventListener("click", () => {
    addTaskItem(input.value.trim());
    resetInput();
});

input.addEventListener("keydown", (event) => {
    if(event.key === "Enter") {
        event.preventDefault();
        addTaskItem(input.value.trim());
        resetInput();
    }
});

list.addEventListener("click", (event) => {
    const listItem = event.target.closest("li");

    if (!listItem) return;

    const deleteButton = event.target.closest(".delete");

    if (deleteButton) {
        listItem.remove();
    } else {
        listItem.classList.toggle("completed");
    }
});

function addTaskItem(taskText) {
    if (taskText === "") return;
    
    const clone = temp.content.cloneNode(true);
    const listItem = clone.querySelector("li");
    const textElement = listItem.querySelector(".taskText");

    textElement.textContent = taskText;

    list.appendChild(listItem);
}

function resetInput() {
    input.value = "";
    input.focus();
}