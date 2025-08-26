function addTask() {
      const title = document.getElementById("taskTitle").value;
      const dateTime = document.getElementById("taskDateTime").value;
      if (title.trim() === "" || dateTime === "") {
        alert("Please enter task and date/time!");
        return;
      }

      const li = document.createElement("li");

      const taskDetails = document.createElement("div");
      taskDetails.className = "task-details";
      taskDetails.innerHTML = `<strong>${title}</strong><br><small>${new Date(dateTime).toLocaleString()}</small>`;

      const actions = document.createElement("div");
      actions.className = "task-actions";

      const completeBtn = document.createElement("button");
      completeBtn.innerText = "✔";
      completeBtn.className = "complete";
      completeBtn.onclick = () => {
        li.classList.toggle("completed");
      };

      const editBtn = document.createElement("button");
      editBtn.innerText = "✎";
      editBtn.className = "edit";
      editBtn.onclick = () => {
        const newTitle = prompt("Edit Task", title);
        const newDate = prompt("Edit Date & Time (YYYY-MM-DD HH:MM)", dateTime.replace("T", " "));
        if (newTitle) {
          taskDetails.innerHTML = `<strong>${newTitle}</strong><br><small>${new Date(newDate).toLocaleString()}</small>`;
        }
      };

      const deleteBtn = document.createElement("button");
      deleteBtn.innerText = "🗑";
      deleteBtn.className = "delete";
      deleteBtn.onclick = () => {
        li.remove();
      };

      actions.appendChild(completeBtn);
      actions.appendChild(editBtn);
      actions.appendChild(deleteBtn);

      li.appendChild(taskDetails);
      li.appendChild(actions);

      document.getElementById("taskList").appendChild(li);

      document.getElementById("taskTitle").value = "";
      document.getElementById("taskDateTime").value = "";
    }