document.addEventListener('DOMContentLoaded',()=>{
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');
    const emptyImage = document.querySelector('.empty-image');
    let noOfTasks = document.getElementById('noOfTasks');
    let taskNo = 0;
    let completedNo = 0;
    let completedTasks = document.getElementById('completedTasks');

    const addTask = (event)=>{
        console.log("add");
        event.preventDefault();
        
        const textedTask = taskInput.value.trim();
        if(!textedTask){
            return;
        }
        const li = document.createElement('li');
        li.innerHTML= `
        <input type="checkbox" class="checkbox"><span class="text">${textedTask}</span>
        <div class="task-buttons"> 
        <button class="edit-btn"><i class="fa-solid fa-pen"></i></button>
        <button class="delete-btn"><i class="fa solid fa-trash"></i></button>
        </div>`;  

        const checkbox = li.querySelector('.checkbox')
        const editBtn = li.querySelector('.edit-btn');
        const text = li.querySelector(".text");

        checkbox.addEventListener('change',()=>{
            const isChecked = checkbox.checked;
            li.classList.toggle('completed',isChecked);
            editBtn.disabled = isChecked;
            editBtn.style.opacity = isChecked? '0.5' : '1';
            editBtn.style.pointerEvents = isChecked? 'none' : 'auto';
            text.style.textDecoration = isChecked? 'line-through': 'none';
            if(isChecked)
            {
                completedNo++;
                completedTasks.innerHTML = completedNo;
            }
            if(!isChecked)
            {
                completedNo--;
                completedTasks.innerHTML = completedNo;
            }
            
            if(noOfTasks.textContent === completedTasks.textContent){
                console.log("display success img")     
                document.getElementById("success").style.display = "block";
                document.getElementById("pending").style.display = "none";
            }else{
                console.log("display pending img")    
                document.getElementById("success").style.display = "none";
                document.getElementById("pending").style.display = "block";
            }

        });
        editBtn.addEventListener('click',()=>{
           if(!checkbox.checked)
            {
                taskInput.value = li.querySelector('span').textContent;
                li.remove();
                if(taskNo !== 0){
                    taskNo--;
                }
                noOfTasks.innerHTML = taskNo;
            }
        });
        li.querySelector('.delete-btn').addEventListener('click',()=>{
            li.remove();
            if(completedNo !== 0)
            {
                taskNo--;
                completedNo--;
                completedTasks.innerHTML = completedNo;
                noOfTasks.innerHTML = taskNo;
            }else{
                taskNo--;
                noOfTasks.innerHTML = taskNo;
            }
            if(noOfTasks.textContent === '0' && completedTasks.textContent === '0'){
                document.getElementById("success").style.display = "none";
                document.getElementById("pending").style.display = "block";
            }
        });
        taskList.appendChild(li);
        taskInput.value = "";
        taskNo++;
       // toggleEmptyState();
       noOfTasks.innerHTML = taskNo;
    };

    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress',(e) =>{
        if(e.key == 'Enter')
        {
            addTask(e);
        }
    });

    //speech Recognize to Text
    const speecRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const speakText = document.getElementById("SpeechRecognition");
    if(!speecRecognition){
        alert("This WebBrowser is not supportive. Please Try on other Browser");
    }else
    {
        try
        {
            const recognition = new webkitSpeechRecognition();
            recognition.continuous = false;
            recognition.lang = "en-US";
            recognition.interimResults = false;
            //recognition.maxAlternatives = 1;
            
            speakText.addEventListener('click',() =>{
                recognition.start();
            });
            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                console.log("taskInput.value>>"+taskInput.value)
                taskInput.value = transcript;
            }
            recognition.onerror = (event) => {
                console.log("Speech Recognition is not supported in this Browser");
            }

        }catch(error)
        {
            console.log("The error is:"+error);
        }
    }

    
})