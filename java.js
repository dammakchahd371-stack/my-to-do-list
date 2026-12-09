let taskInput = document.getElementById("taskInput");

let addBtn = document.getElementById("addBtn");

let taskList = document.getElementById("taskList");
let taskCategory = document.getElementById("taskCategory");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
function updateCounter() {

    let total = taskList.children.length;
    let completed = 0;

    for (let i = 0; i < total; i++) {

        if (taskList.children[i].style.textDecoration === "line-through") {
            completed++;
        }

    }

    let remaining = total - completed;
    let progress = 0;

if (total > 0) {
    progress = (completed / total) * 100;
}

document.getElementById("progressFill").style.width = progress + "%";

document.getElementById("progressText").textContent = Math.round(progress) + "% completed";

    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("remainingTasks").textContent = remaining;

}


addBtn.addEventListener("click", function() {

    let taskText = taskInput.value;

    if (taskText === "") {
        alert("Please write a task");
    } 
    else {

       let newTask = {
    text: taskText,
    category: taskCategory.value,
    completed: false
};

tasks.push(newTask);

        saveTasks();

        let li = document.createElement("li");
        li.textContent = taskText;

        let category = document.createElement("span");
        category.textContent = taskCategory.value;
        li.appendChild(category);

        let doneBtn = document.createElement("button");
        doneBtn.textContent = "✓";

      doneBtn.addEventListener("click", function() {
    newTask.completed = true;
    saveTasks();
    li.style.textDecoration = "line-through";
    updateCounter();
});

        li.appendChild(doneBtn);

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "×";

        deleteBtn.addEventListener("click", function() {
            tasks.splice(tasks.indexOf(newTask), 1);
    saveTasks();
            li.remove();
            updateCounter();
        });

        li.appendChild(deleteBtn);

        taskList.appendChild(li);
        updateCounter();

        taskInput.value = "";
    }

});


updateCounter();
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function displayTasks() {

    taskList.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {

        let task = tasks[i];

        let li = document.createElement("li");
        li.textContent = task.text;

        if (task.completed === true) {
            li.style.textDecoration = "line-through";
        }

        let category = document.createElement("span");
        category.textContent = task.category;
        li.appendChild(category);

        let doneBtn = document.createElement("button");
        doneBtn.textContent = "✓";

        doneBtn.addEventListener("click", function() {
            task.completed = true;
            saveTasks();
            displayTasks();
        });

        li.appendChild(doneBtn);

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "×";

        deleteBtn.addEventListener("click", function() {
            tasks.splice(i, 1);
            saveTasks();
            displayTasks();
        });

        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    }

    updateCounter();
}
displayTasks();