function createTaskManager() {
  let tasks = [];
  let id = 1;

  function add(title) {
    tasks.push({
      id: id,
      title: title,
      done: false
    });
    id++;
  }

  function del(taskId) {
    tasks = tasks.filter(task => task.id !== taskId);
  }

  function complete(taskId) {
    tasks.forEach(task => {
      if (task.id === taskId) {
        task.done = true;
      }
    });
  }

  function show(type) {
    let list = tasks;

    if (type === "pending") {
      list = tasks.filter(task => task.done === false);
    }

    if (type === "completed") {
      list = tasks.filter(task => task.done === true);
    }

    if (list.length === 0) {
      return "No tasks";
    }

    let text = "";
    list.forEach(task => {
      text += task.id + ". " + task.title;
      text += task.done ? " (Done)\n" : " (Pending)\n";
    });

    return text;
  }

  return { add, del, complete, show };
}

let tm = createTaskManager();

function app() {
  while (true) {
    let choice = prompt(
      "TASK MANAGER\n" +
      "1 Add Task\n" +
      "2 Delete Task\n" +
      "3 Complete Task\n" +
      "4 Show All\n" +
      "5 Show Pending\n" +
      "6 Show Completed\n" +
      "0 Exit"
    );

    if (choice === null || choice === "0") break;

    if (choice === "1") {
      let title = prompt("Enter task title:");
      if (title) {
        tm.add(title);
        alert(tm.show());
      }
    }

    else if (choice === "2") {
      let id = Number(prompt("Enter task id:"));
      tm.del(id);
      alert(tm.show());
    }

    else if (choice === "3") {
      let id = Number(prompt("Enter task id:"));
      tm.complete(id);
      alert(tm.show());
    }

    else if (choice === "4") alert(tm.show());
    else if (choice === "5") alert(tm.show("pending"));
    else if (choice === "6") alert(tm.show("completed"));
    else alert("Wrong choice");
  }

  alert("Program Ended");
}

app();
