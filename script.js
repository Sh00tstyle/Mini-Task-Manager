const button = document.getElementById("addTaskBtn");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");
const temp = document.getElementById("taskTemplate");

let data = [];

button.addEventListener("click", submit);

input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault();
        submit();
    }
});

list.addEventListener("click", (event) => {
    const listItem = event.target.closest("li");

    if (!listItem) return;

    const deleteButton = event.target.closest(".delete");
    const textElement = listItem.querySelector(".taskText");

    if (deleteButton) {
        removeTaskItem(textElement.textContent);
    } else {
        toggleCompleted(textElement.textContent);
    }

    render();
});

function submit() {
    addTaskItem(input.value.trim());
    resetInput();
    render();
}

function getIndexByText(taskText) {
    if (taskText === "") return -1;

    for (let i = 0; i < data.length; i++) {
        if (data[i].text === taskText) return i;
    }

    return -1;
}

function addTaskItem(taskText) {
    if (taskText === "" || getIndexByText(taskText) >= 0) return;

    data.push({completed: false, text: taskText});
}

function removeTaskItem(taskText) {
    const taskIndex = getIndexByText(taskText);

    if (taskIndex < 0) return;

    data.splice(taskIndex, 1);
}

function toggleCompleted(taskText) {
    const taskIndex = getIndexByText(taskText);

    if (taskIndex < 0) return;

    data[taskIndex].completed = !data[taskIndex].completed;
}

function resetInput() {
    input.value = "";
    input.focus();
}

function render() {
    list.innerHTML = "";

    for (let i = 0; i < data.length; i++) {
        const clone = temp.content.cloneNode(true);
        const listItem = clone.querySelector("li");
        const textElement = listItem.querySelector(".taskText");

        textElement.textContent = data[i].text;

        if (data[i].completed)
            listItem.classList.add("completed");

        list.appendChild(listItem);
    }
}