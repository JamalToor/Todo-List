 const inputBox = document.getElementById('inputbox');
 const addBtn = document.getElementById('addbtn');
 const todoList = document.getElementById('todolist');

 let editTodo = null;
//function to add todo
 const addTodo = (event)=>{
    event.preventDefault();
    const inputText = inputBox.value.trim();
    if(inputText.length<=0){
        alert("You must write something in your todo");
        return false;
    }

    if(addBtn.value === "Edit"){
      editTodo.target.previousElementSibling.innerHTML = inputText;
      addBtn.value = "Add";
      inputBox.value = "";
    }
    else{
    //creating list and p tag
    const li = document.createElement("li");
    const p =document.createElement("p");
    p.innerHTML = inputText;
    li.appendChild(p);
    todoList.appendChild(li); 
    inputBox.value = "";

    //Edit Button
    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.classList.add("btn", "editbtn");
    li.appendChild(editBtn);


     //Creating Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Remove";
    deleteBtn.classList.add("btn","deletebtn");
    li.appendChild(deleteBtn);
    // todoList.appendChild(li);
    // input.value = "";
    saveLocalTodo(inputText);
   }
  } 
  
//function to update : (Edit / Delete) to do
 const updateTodo = (e)=>{
  //  console.log(e.target.innerHTML);
  if(e.target.innerHTML === "Remove"){
    todoList.removeChild(e.target.parentElement);
  }

  if(e.target.innerHTML === "Edit"){
    inputBox.value = e.target.previousElementSibling.innerHTML;
    inputBox.focus();
    addBtn.value = "Edit";
    editTodo = e;
    
  }

 }

 




 addBtn.addEventListener('click',addTodo);
 todoList.addEventListener('click',updateTodo);