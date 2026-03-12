let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){

localStorage.setItem("tasks",JSON.stringify(tasks));

}

function displayTasks(){

let list=document.getElementById("taskList");

list.innerHTML="";

tasks.forEach((task,index)=>{

let li=document.createElement("li");

if(task.completed){

li.classList.add("completed");

}

li.innerHTML=`

<strong>${task.text}</strong><br>

📅 ${task.date} ⏰ ${task.time}

<br>

Priority: ${task.priority}

`;

li.onclick=function(){

toggleTask(index);

};

let del=document.createElement("button");

del.innerText="Delete";

del.className="delete";

del.onclick=function(e){

e.stopPropagation();

deleteTask(index);

};

li.appendChild(del);

list.appendChild(li);

});

saveTasks();

}

function addTask(){

let text=document.getElementById("taskInput").value;

let date=document.getElementById("taskDate").value;

let time=document.getElementById("taskTime").value;

let priority=document.getElementById("taskPriority").value;

if(text===""){

alert("Enter task");

return;

}

tasks.push({

text,

date,

time,

priority,

completed:false

});

document.getElementById("taskInput").value="";

displayTasks();

}

function deleteTask(index){

tasks.splice(index,1);

displayTasks();

}

function toggleTask(index){

tasks[index].completed=!tasks[index].completed;

displayTasks();

}

displayTasks();
