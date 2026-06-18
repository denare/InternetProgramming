$(document).ready(function () {

    // Add Task
    $("#addTask").click(function () {

        let task = $("#taskInput").val().trim();

        if (task === "") {
            alert("Please enter a task");
            return;
        }

        let newTask = `
            <li>
                <span class="task-text">${task}</span>
                <button class="delete-btn">Delete</button>
            </li>
        `;

        $("#taskList").append(newTask);

        console.log("Task Added: " + task);

        $("#taskInput").val("");
    });

    // Event Delegation for Completing Tasks
    $("#taskList").on("click", ".task-text", function () {

        $(this).toggleClass("completed");

        console.log("Task Completed/Toggled: " + $(this).text());
    });

    // Event Delegation for Deleting Tasks
    $("#taskList").on("click", ".delete-btn", function () {

        let taskName = $(this)
            .siblings(".task-text")
            .text();

        console.log("Task Deleted: " + taskName);

        $(this).parent().remove();
    });

});