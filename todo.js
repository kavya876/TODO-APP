let tasks= JSON.parse(localStorage.getItem("todoTasks"))|| [];
function addTask(){
    const input=document.getElementById('txt').value.trim();
    const deadline=document.getElementById('deadline').value;
    if(input!=="" && deadline!==""){
        tasks.push({text:input , state:false,deadline:deadline});
        saveTasks()
        renderTasks();
        document.getElementById('txt').value="";
        document.getElementById('deadline').value="";
    }else{
        alert("enter task and deadline");
    }
}
function renderTasks(){
    const list=document.getElementById('taskList');
    list.innerHTML="";
    tasks.forEach((task,index)=>{
        const li=document.createElement('li');
        li.className=task.state?"completed":"not-completed";
        li.innerHTML=`<span class="tick" onClick="toggleTask(${index})">${task.state ?'✔️':'⬜'}</span>
        <span class='task-text'>${task.text}</span>
        <button id="delete-btn" onClick="deleteTask(${index})" >Remove</button>`;
        list.appendChild(li);

    })

}
function deleteTask(index){
    tasks.splice(index,1);
    renderTasks();
}
function saveTasks(){
    localStorage.setItem("todoTasks",JSON.stringify(tasks));
    
}
function toggleTask(index){
    tasks[index].state=!tasks[index].state;
    saveTasks();
    renderTasks();
}
function checkDealines(){
    const now= new Date();
    tasks.forEach(task=>{
        const taskTime=new Date(task.deadline);
        const timeDiff=taskTime-now;
        if(timeDiff>0 && timeDiff<60000 && !task.state){
            alert(`Your "${task.text}" deadline is near`);
        }
    })
} 
setInterval(checkDealines,60000);
renderTasks();
