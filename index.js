document.addEventListener("DOMContentLoaded", loadSavedTasks);

function loadSavedTasks(){
    let retrieveTaskBox  = localStorage.getItem("taskBox");
    if (retrieveTaskBox){
        tryingAgain = JSON.parse(retrieveTaskBox);
        console.log(tryingAgain)
        retrieveTaskBox.forEach(task => {
            createTask(task);
        })
        console.log(retrieveTaskBox)
    } else {
        return alert("No saved tasks here...")
    }
}

function createTask(){


    let taskDetails = {
        taskName: document.getElementById('task-name').value,
        taskInfo: document.getElementById('task-info').value,
        taskDueDate: document.getElementById('task-due-date').value,
        taskDueTime: document.getElementById('task-due-time').value,

    };

    if(taskDetails.taskName==''||taskDetails.taskInfo==''||taskDetails.taskDueDate==''||taskDetails.taskDueTime==''){

        return alert("Please fill in all the inputs before pressing enter!");

    } else {

        let taskBox = document.createElement("div");
        taskBox.className = "main-task-box";
        taskBox.addEventListener('dblclick', editTask)
        taskBox.innerHTML = `
        <div class="top-box">
            <input type="checkbox">
            <h2 class="editable-title"> ${taskDetails.taskName}</h2>
        </div>
        <p class="editable-text">${taskDetails.taskInfo}</p>
        <p class="due-stuff">Due <input type="date" class="editable-date" value="${taskDetails.taskDueDate}" disabled> at <input type="time" class="editable-time" value="${taskDetails.taskDueTime}" disabled></p>
        <small>Creation Date: ${new Date().toLocaleString()}</small>
        <br>
        <button class="delete-task" onclick="deleteTask(this.parentElement)">DELETE</button>
        `

        document.body.appendChild(taskBox);

        let savedTaskBox = JSON.stringify(taskDetails);

        localStorage.setItem("taskBoxStuff",savedTaskBox)

        document.getElementById('task-name').value = "";
        document.getElementById('task-info').value = "";
        document.getElementById('task-due-date').value = "";
        document.getElementById('task-due-time').value = "";
    

    }
}


function editTask(randomParameterMwahahaha){

    let boxEdit = randomParameterMwahahaha.currentTarget;
    
    let titleEdit = boxEdit.querySelector('.editable-title');
    let textEdit = boxEdit.querySelector('.editable-text');
    let dateEdit = boxEdit.querySelector('.editable-date');
    let timeEdit = boxEdit.querySelector('.editable-time');


    titleEdit.contentEditable=true;
    textEdit.contentEditable=true;
    dateEdit.disabled=false;
    timeEdit.disabled=false;

    boxEdit.focus();

    boxEdit.addEventListener('focusout', lockEdit)

    
}

function lockEdit(randomParameterMwahahaha){

    let boxEdit = randomParameterMwahahaha.currentTarget;
    
    let titleEdit = boxEdit.querySelector('.editable-title');
    let textEdit = boxEdit.querySelector('.editable-text');
    let dateEdit = boxEdit.querySelector('.editable-date');
    let timeEdit = boxEdit.querySelector('.editable-time');
        
    titleEdit.contentEditable=false;
    textEdit.contentEditable=false;
    dateEdit.disabled=true;
    timeEdit.disabled=true;
}


function deleteTask(sayByeBye){
    sayByeBye.remove();
} 

