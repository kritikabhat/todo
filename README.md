# Welcome to To-Do-List 2.0
- Deployed <a href="https://kritikabhat.github.io/todo/">here</a>
- This is a to-do application that allows you to add tasks to track. 
- Each task is tracked via a name, due date and progress.
- You can archive tasks once you have completed them. And you can unarchive them as well.
- You can also toggle the "progress" status from "Not Started" to "In Progress"

So, a task goes through three states: Not Started, In Progress and then Complete.

[![-----------------------------------------------------](https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/colored.png)](#table-of-contents)

Changes from the <a href="https://kritikabhat.github.io/to-do-list/">original</a> version:
- Used Webpack to bundle the content
- Much cleaner code
- Kept the original layout/design, except for using modal/dialog to add new tasks (cleaner, more sensible code)
- Now using localStorage to have persistent storage of tasks so it can actually be used as a to-do-list
- localStorage keeps track of both active and archived tasks!

Adding new tasks using modal:
<img src="./images/addTask.png" alt="add task page in a modal">

Active tasks:
<img src="./images/activeTasks.png" alt="picture showing active tasks">

Archived tasks:
<img src="./images/archivedTasks.png" alt="picture showing archived tasks">

Local storage:
<img src="./images/localStorage.png" alt="picture of local storage showing archive[] and tasks[]">

[![-----------------------------------------------------](https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/colored.png)](#table-of-contents)

In the older version, "add task" happened in the same window:

<img src="./images/oldAddTask.png" alt="Older add task in same window">