import "./styles.css"
import { moveToArchive, addTaskToHomeDOM, unArchive, changeProgressStatus } from "./domMethods.js"
// also when page loads for the first time, pull from previous localstorage


const homePage = document.getElementById("homePage")
const archivePage = document.getElementById("archivePage")
const addTaskPage = document.getElementById("addTaskPage")
const leftBar = document.getElementById("leftBar")
const dialog = document.querySelector("dialog")

const tasks = []
const archive = []
class Task {
    constructor(task, date, progress) {
        this.task = task
        this.date = date
        this.progress = progress
    }
}
const addTaskToHome = (task, date, progress) => {
    const taskRow = new Task(task, date, progress)
    tasks.push(taskRow) // Add to tasks[]
    localStorage.setItem('tasks', JSON.stringify(tasks))
    localStorage.setItem('archive', JSON.stringify(archive))
    addTaskToHomeDOM(taskRow)
}

const handleDoneCheckBox = (e) => {
    if (e.target.checked === true) { 
        e.target.parentNode.classList.add("hidden")
        e.target.parentNode.classList.remove("row")  
    }
    const children = e.target.parentNode.children
    let arr = []
    for (const child of children) {
        arr.push(child.textContent)
    }
    const taskRow = new Task(arr[0], arr[1], "Complete")

    // Removed from tasks[] and moved to archive[]
    for (let i = 0; i < tasks.length; i++) { // Remove from tasks[]
       if (tasks[i].task === taskRow.task) {
        tasks.splice(i, 1)
        archive.push(taskRow)

        localStorage.setItem('tasks', JSON.stringify(tasks))
        localStorage.setItem('archive', JSON.stringify(archive))
       }
    }
    moveToArchive(taskRow)

}
const handleSubmitTaskHomeBtn = () => {
    const task = document.getElementById("task")
    const date = document.getElementById("date")
    const progressCheckBox = document.getElementById("progressCheckBox")
    let progress
    if (task.value === "" || !date.value) {
        alert("Both Task and Date are mandatory fields.")
        return
    }
    progress = (progressCheckBox.value === "notStarted") ? "Not Started" : "In Progress"
    addTaskToHome(task.value, date.value, progress)
    dialog.close()
    
    task.value = ""
    task.placeholder = "Task"
    progressCheckBox.value = "notStarted"
    date.value = ""
}
const setUpPage = () => {
    document.addEventListener("click", (e) => {
        if (e.target.id === "homeLeftBarBtn") {
            archivePage.classList.add("hidden")
            homePage.classList.remove("hidden")
        } else if (e.target.id === "archiveLeftBarBtn") {
            homePage.classList.add("hidden")
            archivePage.classList.remove("hidden")
        } else if (e.target.id === "addHeaderBtn") {
            dialog.showModal()
            dialog.closedBy = "any"
        } else if (e.target.id === "submitTaskHeaderBtn") {
            handleSubmitTaskHomeBtn()
        }
    })
    archivePage.addEventListener("click", (e) => {
        if (e.target.classList[0] === "progress") {
            // Remove from archive[], add to tasks[]
            unArchive(e)

            for (let i = 0; i < archive.length; i++) {
                if (archive[i] === e.target.parentNode.firstChild) {
                    archive[i].splice(i, 1)
                }
            }
            const taskRow = new Task(
                e.target.parentNode.children[0].textContent, 
                e.target.parentNode.children[1].textContent, 
                "Not Started")
            tasks.push(taskRow)

            localStorage.setItem('tasks', JSON.stringify(tasks))
            localStorage.setItem('tasks', JSON.stringify(archive))
        } else return
    })
    homePage.addEventListener("click", (e) => {
        if (e.target.classList[0] === "progress") {
            changeProgressStatus(e)

            for (let i = 0; i < tasks.length; i++) { // Update tasks
                if (tasks[i].task === e.target.parentNode.firstChild.textContent) {
                    tasks[i].progress = (tasks[i].progress === "Not Started") 
                                    ? "In Progress" : "Not Started"
                                    
                    localStorage.setItem('tasks', JSON.stringify(tasks))
                    localStorage.setItem('archive', JSON.stringify(archive))
                }
            }
        }
        else if (e.target.classList[0] === "done")
            handleDoneCheckBox(e)
        else
            return
    })
}

function reloadFromLocalStorage() { // reload tasks[], archive[] 
    const jsonParsedTasks = JSON.parse(localStorage.getItem('tasks'))
    const jsonParsedArchive = JSON.parse(localStorage.getItem('archive'))

    for (const item of jsonParsedTasks) {
        const taskRow = new Task(item.task, item.date, item.progress)
        tasks.push(taskRow)
        addTaskToHomeDOM(taskRow)
    }
    for (const item of jsonParsedArchive) {
        const taskRow = new Task(item.task, item.date, item.progress)
        archive.push(taskRow)
        moveToArchive(taskRow)
    }
}

function deleteTaskPermanently() {
    if (!confirm("Are you sure you want to permanently delete this task?"))
                return
    // delete permanently from archive area
}

setUpPage()
reloadFromLocalStorage()