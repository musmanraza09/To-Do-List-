 var taskInput = document.getElementById("taskInput");
 var taskList = document.getElementById("taskList");

    function addTask() {
      var taskText = taskInput.value.trim();
      if (taskText === "") {
        alert("Please enter a task!");
        return;
      }

      var li = document.createElement("li");

      var input = document.createElement("input");
      input.type = "text";
      input.value = taskText;
      input.className = "task-text";
      input.disabled = true;

      var actions = document.createElement("div");
      actions.className = "actions";

      var editBtn = document.createElement("button");
      editBtn.textContent = " Edit";
      editBtn.className = "edit";
      editBtn.onclick = () => toggleEdit(input, editBtn);

      var delBtn = document.createElement("button");
      delBtn.textContent = " Delete";
      delBtn.className = "delete";
      delBtn.onclick = () => li.remove();

      actions.appendChild(editBtn);
      actions.appendChild(delBtn);

      li.appendChild(input);
      li.appendChild(actions);
      taskList.appendChild(li);

      taskInput.value = "";
    }

    function toggleEdit(input, button) {
      if (input.disabled) {
        input.disabled = false;
        input.focus();
        button.textContent = " Save";
      } else {
        input.disabled = true;
        button.textContent = " Edit";
      }
    }