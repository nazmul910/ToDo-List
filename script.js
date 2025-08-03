document.addEventListener("DOMContentLoaded",() =>{
    const storedTasks = JSON.parse(localStorage.getItem("tasks"));

    if(storedTasks){
        storedTasks.forEach((task) => tasks.push(task));
        updateTaskList();    
    }
})

const titleInput = document.getElementById("titleInput");
const descriptionInput = document.getElementById("descriptionInput")

let tasks = []
let editIndex = -1;

const storeTasks = () =>{
    localStorage.setItem('tasks',JSON.stringify(tasks))
};

const addTask = () =>{
    
    const title = titleInput.value;
    const description = descriptionInput.value;

    if(title && description ){
        if (editIndex !== -1) {            
            tasks[editIndex].title = title;
            tasks[editIndex].des = description;
            editIndex = -1;
            
        } else {
            tasks.push({ title: title, des: description, completed: false, time: new Date().toDateString() });
        }

        titleInput.value = "";
        descriptionInput.value = "";

        updateTaskList();
        storeTasks()

    }else{
        alert("Title and Description must be fill")
    }

    updateTaskList();
    storeTasks();
}

const toggleTaskComplate = (index) =>{
    tasks[index].completed = !tasks[index].completed;
    updateTaskList();
    storeTasks();
}

const editTask = (index) => {
    const task = tasks[index];
    titleInput.value = task.title;
    descriptionInput.value = task.des;
    editIndex = index;
    storeTasks();
};

const deleteTask = (index) =>{
    alert("Are you sure Delete this task!!")
    tasks.splice(index,1);
    updateTaskList()
    storeTasks();
}



const updateTaskList = () =>{
    const taskList = document.getElementById("task-list");
    const searchTodo = document.getElementById("searchInput").value.toLowerCase();
    taskList.innerHTML = "";

    tasks.filter((task) =>{
        return(
            task.title.toLowerCase().includes(searchTodo) || task.des.toLowerCase().includes(searchTodo)
        )
    }).forEach((task,index) =>{
        console.log("task: ",task)
        const listItem = document.createElement("li")
        listItem.innerHTML = `
             <div class="taskItem">
               <div class="task ${task.completed ? "completed" : ""} " >
                 <div class="title_section">
                  <input ${task.completed} type="checkbox" class="checkbox">
                  <p>${task.title}</p>
                 </div>
                 <p>${task.des} </p>
                 <p>${task.time} </p>
                 <p>${task.completed ? "Completed" :"Pending"} </p>
                </div>
                <div class="icons">
                 <button class="edit" onClick="editTask(${index})">Edit</button>
                 <button class="delete" onClick="deleteTask(${index})">Delete</button>
                </div>
              </div>
        `
         const checkbox = listItem.querySelector(".checkbox");

         checkbox.checked = task.completed;

         checkbox.addEventListener("change", () => {
           toggleTaskComplate(index);
           updateTaskList()
       });
        taskList.append(listItem)
    })
}

document.getElementById("searchInput").addEventListener("input", () => {
    updateTaskList();
});

document.getElementById("add").addEventListener("click",(e) =>{
    e.preventDefault();
    addTask()
})