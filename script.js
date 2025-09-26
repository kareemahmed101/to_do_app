let input_text = document.querySelector("input");
let add_task = document.querySelector(".add_task");
let count = document.querySelectorAll(".tasks_count span");
let no_tasks = document.querySelector("#no_tasks");
let tasks_ul = document.querySelector(".tasks_ul");

function update_count() {
  const allTasks = tasks_ul.querySelectorAll(".task_li");
  const total = allTasks.length;

  const checkedTasks = tasks_ul.querySelectorAll(".task_li.checked");
  const checked = checkedTasks.length;

  count[0].innerHTML = `Total tasks: ${total}`;
  count[1].innerHTML = `Checked tasks: ${checked}`;
  count[2].innerHTML = `Unchecked tasks: ${total - checked}`;
}

function checkempty() {
  const allTasks = tasks_ul.querySelectorAll(".task_li");
  if (allTasks.length!== 0) {
    no_tasks.classList.add("none");
    tasks_ul.classList.remove("none");
  } else {
    no_tasks.classList.remove("none");
    tasks_ul.classList.add("none");
  }
  update_count();
}

function validation() {
  if (input_text.value.trim() == "") {
    alert("You can't add empty task");
    return false;
  }
  else if (input_text.value.trim().length <= 3) {
    alert("Your task can't be <= 3 characters");
    return false;
  }
  return true;
}

function addtask() {
  if (!validation()) {
    input_text.value = "";
    return};


  tasks_ul.innerHTML +=
    `<li class="task_li">${input_text.value.trim()} <i class="delete fa-solid fa-trash"></i></li>`;

  input_text.value = "";
  checkempty();
}

add_task.addEventListener("click", addtask);

document.addEventListener("click", function (e) {
  if (e.target.classList.contains("delete")) {
    e.target.parentElement.remove();
    checkempty();
  }
});

document.addEventListener("click", function (e) {
  if (e.target.classList.contains("task_li")) {
    e.target.classList.toggle("checked");
    update_count(); 
  }
});


checkempty();

count[1].addEventListener("click", function () {
  const allTasks = tasks_ul.querySelectorAll(".task_li");
  const checkedTasks = tasks_ul.querySelectorAll(".task_li.checked");

  if (checkedTasks.length === 0) {
    no_tasks.innerText = "No checked tasks";
    no_tasks.classList.remove("none");
    tasks_ul.classList.add("none");
    return;
  } else {
    no_tasks.classList.add("none");
    tasks_ul.classList.remove("none");
  }

  allTasks.forEach(task => {
    task.classList.remove("none");
    if (!task.classList.contains("checked")) {
      task.classList.add("none");
    }
  });
});

count[0].addEventListener("click", function () {
  const allTasks = tasks_ul.querySelectorAll(".task_li");
 

  if (allTasks.length === 0) {
    no_tasks.innerText = "No tasks have been added";
    no_tasks.classList.remove("none");
    tasks_ul.classList.add("none");
    return;
  } else {
    no_tasks.classList.add("none");
    tasks_ul.classList.remove("none");
  }

  allTasks.forEach(task => {
    task.classList.remove("none");
   
  });
});

count[2].addEventListener("click", function () {
  const allTasks = tasks_ul.querySelectorAll(".task_li");
  const uncheckedTasks = Array.from(allTasks).filter(task => !task.classList.contains("checked"));

  if (uncheckedTasks.length === 0) {
    no_tasks.innerText = "No unchecked tasks";
    no_tasks.classList.remove("none");
    tasks_ul.classList.add("none");
    return;
  }

  no_tasks.classList.add("none");
  tasks_ul.classList.remove("none");
  allTasks.forEach(task => {
    task.classList.remove("none");
    if (task.classList.contains("checked")) task.classList.add("none");
  });
});