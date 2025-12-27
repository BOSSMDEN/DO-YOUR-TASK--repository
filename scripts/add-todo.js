const todoList = JSON.parse(localStorage.getItem('todoList')) || [];

renderTodoList();

document.querySelector('.js-add-button')
.addEventListener('click',() =>{ addToList() });


function renderTodoList(){
  let todoListHTML = '';
  
  todoList.forEach((todoObject) => {
    const {todoName , todoDate} = todoObject;
    const html = `
      <div class="todo-name">${todoName}</div>
      <div class="todo-time">${todoDate}</div>
      <button class="finish-button">FINISH</button>
      <button class="remove-button js-remove-button">REMOVE</button>
    `
    todoListHTML += html;
  });

  document.querySelector('.js-todo-grid')
    .innerHTML = todoListHTML ;

  document.querySelectorAll('.js-remove-button')
    .forEach((removeButton, index) => {
      removeButton.addEventListener('click', () =>{
        todoList.splice(index, 1);
        
        renderTodoList();
        saveToLocalStorage();
      })
    })  
}

function addToList() {
  
  const nameInputElement = document.querySelector('.js-add-todo-name');
  const todoName = nameInputElement.value;
  const dateInputElement = document.querySelector('.js-add-todo-time');
  const todoDate = dateInputElement.value;

  todoList.push({todoName, todoDate});
  console.log(todoList);

  renderTodoList();
  saveToLocalStorage();
}

function removeTodo (){

}

function saveToLocalStorage(){
  localStorage.setItem('todoList',JSON.stringify(todoList));
}