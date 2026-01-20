let tasks = [];   // Array

function menu() {
  let choice = prompt(
    "TO-DO LIST\n" +
    "1. Add Task\n" +
    "2. View Tasks\n" +
    "3. Delete Task\n" +
    "4. Exit\n\n" +
    "Enter choice:"
  ); 
  try {
    if (choice === "1") {
      addTask();
    } else if (choice === "2") {
      viewTasks();
    } else if (choice === "3") {
      deleteTask();
    } else if (choice === "4") {
      alert("Exited To-Do List");
    } else {
      alert("Invalid option");
      menu();
    }
  } catch (error) {
    alert("Error occurred");
    menu();
  }
}
function addTask() {
  let task = prompt("Enter task:");
  if (task === "" || task === null) {
    alert("Task cannot be empty");
  } else {
    tasks.push(task);
    alert("Task added");
  }
  menu();
}
function viewTasks() {
  if (tasks.length === 0) {
    alert("No tasks available");
  } else {
    let list = "Your Tasks:\n";
    for (let i = 0; i < tasks.length; i++) {
      list += (i + 1) + ". " + tasks[i] + "\n";
    }
    alert(list);
  }
  menu();
}
function deleteTask() {
  if (tasks.length === 0) {
    alert("No tasks to delete");
    menu();
    return;
  }
 let num = prompt("Enter task number:");
  let index = num - 1;

  if (index >= 0 && index < tasks.length) {
    tasks.splice(index, 1);
    alert("Task deleted");
  } else {
    alert("Invalid task number");
  }
  menu();
}
// Start program
menu();
const user = {
  name: "Dua",
  greet: function () {
    setTimeout(function () {
      console.log(this.name);
    }.bind(this), 1000);
  }
};

user.greet();



