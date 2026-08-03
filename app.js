const inputTask = document.querySelector(".inputTask");
const buttonAdd = document.querySelector(".btnTask");
const List = document.querySelector(".task-list");
const counter = document.querySelector(".counter");

buttonAdd.addEventListener("click", AddTask);

function AddTask() {
    const text = inputTask.value; 
    
    if (text.trim() === ""){
        return;
    }

    createTask(text);

    inputTask.value = "";
};

function createTask(text){
    const task = document.createElement("article");
    task.classList.add("task-card", "entering");
    
    task.innerHTML = `
    <div class="task-left">
    <button class="btn-check">
    </button>
    
    <p class="task-text">${text}</p>
    </div>

    <button class="btn-delete">
    <i class="fa-solid fa-trash"></i>
    </button>
    `;
    
    const btnCheck = task.querySelector(".btn-check");
    const taskText = task.querySelector(".task-text");
    const btnDelete = task.querySelector(".btn-delete");

    btnCheck.addEventListener("click", () => {
        btnCheck.classList.toggle("completed");
        taskText.classList.toggle("completed");
    });

    btnDelete.addEventListener("click", () => {
         task.classList.add("deleting");

        task.addEventListener("transitionend", () => {
            task.remove();
            updateCounter();
        }, { once: true });
        
    });

    List.appendChild(task);

    requestAnimationFrame(() => {
        task.classList.remove("entering");
    });
    updateCounter();
};

function updateCounter(){
    const pendingTasks = document.querySelectorAll(".task-card:not(.completed)");
    counter.textContent = `${pendingTasks.length} pending tasks`;
};