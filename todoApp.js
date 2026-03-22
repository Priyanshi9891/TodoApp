const inputbox = document.querySelector("#inputbox");
const listContainer = document.querySelector("#listcontainer");
const botton = document.querySelector("#addbtn");
function addtask(){
    if(inputbox.value ===''){
        alert("you must write something");
    }else{//for adding the new work as list li
        let li = document.createElement("li");   //creating li
        li.innerHTML = inputbox.value;             //adding value to li 
        listContainer.appendChild(li);           //add to list

        let span =document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputbox.value ="";
    saveData();
}
botton.addEventListener("click",addtask);

//function for check and uncheck
listContainer.addEventListener("click",function(e){
    if(e.target.tagName ==="LI"){
        e.target.classList.toggle("checked");
         saveData();
    }else if(e.target.tagName ==="SPAN"){
            e.target.parentElement.remove();
        saveData();
    }
},false);

//function to save the all task to browser
function saveData(){
    localStorage.setItem("data",listContainer.innerHTML);
}

//function to show the task after the refresh of browser
function showtask(){
    listContainer.innerHTML = localStorage.getItem("data");
}
showtask();
