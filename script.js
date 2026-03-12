let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks(){

let list = document.getElementById("taskList");

list.innerHTML = "";

tasks.forEach((task,index)=>{

let li = document.createElement("li");

if(task.completed){
li.classList.add("completed");
}

li.innerHTML = `
<strong>${task.text}</strong><br>
📅 ${task.date} ⏰ ${task.time}
`;

li.onclick = () => toggleTask(index);

let deleteBtn = document.createElement("button");

deleteBtn.innerText = "Delete";

deleteBtn.className = "delete";

deleteBtn.onclick = (e)=>{
e.stopPropagation();
deleteTask(index);
};

li.appendChild(deleteBtn);

list.appendChild(li);

});

saveTasks();

}

function addTask(){

let text = document.getElementById("taskInput").value;

let date = document.getElementById("taskDate").value;

let time = document.getElementById("taskTime").value;

if(text===""){
alert("Please enter task");
return;
}

tasks.push({
text,
date,
time,
completed:false
});

document.getElementById("taskInput").value="";
document.getElementById("taskDate").value="";
document.getElementById("taskTime").value="";

displayTasks();

}

function deleteTask(index){

tasks.splice(index,1);

displayTasks();

}

function toggleTask(index){

tasks[index].completed = !tasks[index].completed;

displayTasks();

}

displayTasks();