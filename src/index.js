import "./styles.css"
import { moveToArchive, addTaskToHomeDOM, unArchive, changeProgressStatus } from "./domMethods.js"

const homePage = document.getElementById("homePage")
const archivePage = document.getElementById("archivePage")
const addTaskPage = document.getElementById("addTaskPage")
const leftBar = document.getElementById("leftBar")
const dialog = document.querySelector("dialog")

const tasks = []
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

    for (let i = 0; i < tasks.length; i++) { // Remove from tasks[]
       if (tasks[i].task === taskRow.task) tasks.splice(i, 1)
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
            unArchive(e)
            const taskRow = new Task( // Re-Add to tasks []
                e.target.parentNode.children[0].textContent, 
                e.target.parentNode.children[1].textContent, 
                "Not Started")
            tasks.push(taskRow)
        } else return
    })
    homePage.addEventListener("click", (e) => {
        if (e.target.classList[0] === "progress")
        changeProgressStatus(e)
        else if (e.target.classList[0] === "done")
            handleDoneCheckBox(e)
        else
            return
    })
}

setUpPage()