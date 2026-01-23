function createTaskManager() {
  let tasks = [];
  let id = 1;

  function add(title) {
    tasks.push({ id: id, title: title, done: false });
    id++;
  }

  function del(taskId) {
    tasks = tasks.filter(t => t.id !== taskId);
  }

  function done(taskId) {
    tasks = tasks.map(t => {
      if (t.id === taskId) t.done = true;
      return t;
    });
  }

  function show(type) {
    let list = tasks;

    if (type === "pending") list = tasks.filter(t => t.done === false);
    if (type === "completed") list = tasks.filter(t => t.done === true);

    if (list.length === 0) return "No tasks 😶";

    let text = "";
    list.forEach(t => {
      text += t.id + ") " + t.title + " - " + (t.done ? "DONE ✅" : "PENDING ⏳") + "\n";
    });
    return text;
  }

  return { add, del, done, show };
}

let tm = createTaskManager();

function app() {
  while (true) {
    let c = prompt(
      "TASK MANAGER\n" +
      "1 Add Task\n" +
      "2 Delete Task\n" +
      "3 Complete Task\n" +
      "4 Show All\n" +
      "5 Show Pending\n" +
      "6 Show Completed\n" +
      "0 Exit"
    );

    if (c === null || c === "0") break;

    if (c === "1") {
      let title = prompt("Task title:");
      if (title && title.trim() !== "") {
        tm.add(title.trim());
        alert("Added ✅\n\n" + tm.show("all"));
      } else {
        alert("Empty title ❌");
      }
    }

    else if (c === "2") {
      let taskId = Number(prompt("Enter task id to delete:"));
      tm.del(taskId);
      alert("After Delete 🗑️\n\n" + tm.show("all"));
    }

    else if (c === "3") {
      let taskId = Number(prompt("Enter task id to complete:"));
      tm.done(taskId);
      alert("After Complete ✅\n\n" + tm.show("all"));
    }

    else if (c === "4") alert("ALL TASKS 📋\n\n" + tm.show("all"));
    else if (c === "5") alert("PENDING ⏳\n\n" + tm.show("pending"));
    else if (c === "6") alert("COMPLETED ✅\n\n" + tm.show("completed"));
    else alert("Wrong option ❌");
  }

  alert("Bye 👋");
}

app();
