//index.js

//console.log(`Current Local Storage Data${localStorage.getItem(userData)}`);

import "./css/styles.css";

import {compareAsc, format} from "date-fns";
import { collectProjects, setLocalStorage, clearLocalStorage } from "./modules/dataManager.js";
import { Projects } from "./modules/projectManager.js";

const projects = new Projects();
projects.setProjects(collectProjects());
projects.checkProjectTodos(1,1);

//clearLocalStorage();

DisplayProjectTabs();

const settingsMBtn = document.querySelector("#o-settings-modal");
const cSettingsMBtn = document.querySelector("#close-settings-modal");
const clrStorageBtn = document.querySelector("#clear-storage");
const oProjectMBtn = document.querySelector("#mProject");
const cProjectMBtn = document.querySelector("#closeModal");
const crProjectMBtn = document.querySelector("#m-cr-project");
const oTodoBtn = document.querySelectorAll("#cr-todo-btn");
const cTodoBtn = document.querySelector("#close-todo-Modal");
const crTodoBtn = document.querySelector("#m-create-todo");
const addTaskBtn = document.querySelector("#append-task");
const cPSett = document.querySelector("#close-project-settings-modal");
const cTSett = document.querySelector("#close-todo-settings-modal");

let tasks = [/*"This is the first Task", "This is the second Task"*/];

settingsMBtn.addEventListener("click", () => {
    const modal = document.querySelector("#settings-modal");
    modal.showModal();
});

cSettingsMBtn.addEventListener("click", () => {
    const modal = document.querySelector("#settings-modal");
    modal.close();
});

clrStorageBtn.addEventListener("click", () => {
    clearLocalStorage();
});

oProjectMBtn.addEventListener("click", () => {
    const modal = document.querySelector("#m-project-modal");
    modal.showModal();
});

cProjectMBtn.addEventListener("click", () => {
    const modal = document.querySelector("#m-project-modal");
    modal.close();
});

//close project settings
cPSett.addEventListener("click", () => {
    const pSettModal = document.querySelector("#project-settings");
    pSettModal.close();
});

//close todo settings
cTSett.addEventListener("click", () => {
    const tSettModal = document.querySelector("#todo-settings");
    tSettModal.close();

    const title = document.querySelector("#settings-todo-title");
    const description = document.querySelector("#settings-todo-description");
    const taskList = document.querySelector("#settings-task-list");
    //const priority = document.querySelector("#settings-todo-priority");
    const date = document.querySelector("#settings-todo-due-date");

    title.value = "";
    description.value = "";
    taskList.replaceChildren();
    date.value = "";
});

//Create the project
crProjectMBtn.addEventListener("click", () => {
    const modal = document.querySelector("#m-project-modal");

    const nameField = document.querySelector("#m-project-n");
    const descArea = document.querySelector("#m-project-d");

    const name = nameField.value.trim();
    const desc = descArea.value.trim();

    const updatedProjects = projects.createProject(name, desc);

    setLocalStorage(updatedProjects);
    DisplayProjectTabs();
    console.log(projects.getProjects());
    modal.close();

    nameField.value = "";const taskForm = document.querySelector("m-add-task");
    descArea.value = "";

    setLocalStorage(projects.getProjects());
});

/*
//Open Create Todo Dialog
crTodoBtns.forEach((crTodoBtn) => {
    crTodoBtn.addEventListener("click", () => {
        const modal = document.querySelector("#m-todo-modal");
        modal.showModal();
    });
});
*/

//Close Create Todo Modal
cTodoBtn.addEventListener("click", () => {
    const modal = document.querySelector("#m-todo-modal");
    modal.removeAttribute("data-temporary-id");
    modal.close();
});

addTaskBtn.addEventListener("click", () => {
    console.log("append-task button click");
    const taskForm = document.querySelector("#m-add-task");
    const taskList = document.querySelector("#task-list");

    let taskItem = document.createElement("li");
    taskItem.textContent = taskForm.value;
    tasks.push(taskForm.value);
    taskList.appendChild(taskItem);
    taskForm.value = "";
});

//create Todo
crTodoBtn.addEventListener("click", () => {
    const modal = document.querySelector("#m-todo-modal");
    const titleForm = document.querySelector("#m-todo-title");
    const descArea = document.querySelector("#m-todo-description");
    const taskList = document.querySelector("#task-list");
    // const taskForm = document.querySelector("m-add-task");
    const priorityCheck = document.querySelector("#m-priority");
    const datePicker = document.querySelector("#m-todo-due-date");

    let title = titleForm.value;
    let desc = descArea.innerHTML;
    let priority = false;
    if(priorityCheck.checked){
        priority = true;
    }
    console.log(`Date Picker Value ${datePicker.value}`)
    let dueDate = format(new Date(datePicker.value), "yyyy-MM-dd");
    // format(new Date(datePicker.value), "yyyy-MM-dd")
    projects.createTodo(modal.getAttribute("data-temporary-id"), title, desc, tasks, priority, dueDate);


    DisplayProjectTabs()
    modal.removeAttribute("data-temporary-id");
    modal.close();
    console.log(projects.getProjects());

    titleForm.value = "";
    descArea.value = "";
    taskList.replaceChildren();
    priorityCheck.value = "";
    datePicker.value = "";

    setLocalStorage(projects.getProjects());
});

function DisplayProjectTabs(){
    //oTodoBtns = null;
    const projectTabs = document.querySelector("#projects-panel");
    projectTabs.replaceChildren();
    const projectsList = projects.getProjects();
    console.log(`ProjectsList ${projectsList}`);
    if(!projectsList.length == 0){
        for(let i = 0 ; i < projectsList.length ; i++){
            let projectGroup = document.createElement("div");
            projectGroup.classList.add("project-group");
            projectGroup.dataset.projectGroupId = projectsList[i].id;

            let tab = document.createElement("div");
            tab.classList.add("project-tab");
            console.log(`Project name ${projectsList[i].name}`);
            let projectName = document.createElement("h4");
            projectName.textContent = projectsList[i].name;

            let createTodo = document.createElement("div");
            createTodo.classList.add("create-todo-button");
            createTodo.textContent = "+";
            createTodo.id = "cr-todo-btn";
            createTodo.dataset.projectId = projectsList[i].id; //data-project-id
            console.log(`Project ID: ${projectsList[i].id}`);

            let settDiv = document.createElement("div");
            let settings = document.createElement("span");
            settings.innerHTML = "settings";
            settings.classList.add("material-symbols-outlined");
            settDiv.appendChild(settings);
            
            tab.appendChild(projectName);
            tab.appendChild(createTodo);
            tab.appendChild(settDiv);
            projectGroup.appendChild(tab);
            projectTabs.appendChild(projectGroup);

            settDiv.addEventListener("click", () => {
                const pSettModal = document.querySelector("#project-settings");
                // pSettModal.setAttribute(`data-project-id`,`${projectsList[i].id}`);
                pSettModal.showModal();

                const delProject = document.querySelector("#delete-project");
                delProject.addEventListener("click", () => {
                    projects.deleteProject(projectsList[i].id);
                    setLocalStorage(projects.getProjects());
                    pSettModal.close();
                    DisplayProjectTabs();
                });
            });

            createTodos(projectsList[i].id);
        }
    }
    const oTodoBtns = document.querySelectorAll("#cr-todo-btn");

    //Open Create Todo Dialog
    oTodoBtns.forEach((crTodoBtn) => {
        crTodoBtn.addEventListener("click", () => {
            const modal = document.querySelector("#m-todo-modal");
            modal.showModal();
            modal.dataset.temporaryId = crTodoBtn.getAttribute("data-project-id");
        });
    });
}

function createTodos(projectid){
    let todos = projects.getProjectTodos(projectid);
    console.log(`Toto ${todos}`);
    if(todos.length == 0){
        return;
    }
    
    const projectGroup = document.querySelector(`[data-project-group-id="${projectid}"]`);
    const todoGroup = document.createElement("div");
    todoGroup.classList.add("todo-group");
    todoGroup.replaceChildren();

    for(let i = 0 ; i < todos.length ; i++){
        let Tab = document.createElement("div");
        Tab.classList.add("div-button");
        let title = document.createElement("h5");
        title.textContent = todos[i].title;
        Tab.dataset.todoId = todos[i].id;
        //let todoEdit = document.createElement("div");
        //todoEdit.textContent = "*";
        let settDiv = document.createElement("div");
        let settings = document.createElement("span");
        settings.innerHTML = "settings";
        settings.classList.add("material-symbols-outlined");
        settDiv.appendChild(settings);
        Tab.appendChild(title);
        todoGroup.appendChild(Tab);
        todoGroup.appendChild(settDiv);

        Tab.addEventListener("click", () => {
            displayTodo(projectid, todos[i].id);
        });

        /* settDiv.addEventListener("click", () => {
            projectSettModel
        }) */

        settDiv.addEventListener("click", () => {
                const tSettModal = document.querySelector("#todo-settings");
                // pSettModal.setAttribute(`data-project-id`,`${projectsList[i].id}`);
                tSettModal.showModal();

                const title = document.querySelector("#settings-todo-title");
                const description = document.querySelector("#settings-todo-description");
                const taskList = document.querySelector("#settings-task-list");
                const priority = document.querySelector("#settings-todo-priority");
                const date = document.querySelector("#settings-todo-due-date");

                title.value = todos[i].title;
                description.value = todos[i].description;
                if(todos[i].priority){
                    priority.checked == true;
                }
                date.value = todos[i].dueDate;
                
                let nTasks = [];
                nTasks = todos[i].tasks;

                for(let t = 0 ; t < todos[i].tasks.length ; t++){
                    let taskItem = document.createElement("li");
                    taskItem.textContent = todos[i].tasks[t];

                    let deleteTaskDiv = document.createElement("div");
                    let deleteIcon = document.createElement("span");
                    deleteIcon.innerHTML = "cancel";
                    deleteIcon.classList.add("material-symbols-outlined");
                    deleteTaskDiv.appendChild(deleteIcon);
                    deleteTaskDiv.setAttribute(`data-task`, todos[i].tasks[t]);
                    taskItem.appendChild(deleteTaskDiv);
                    taskList.appendChild(taskItem);

                    deleteTaskDiv.addEventListener("click", () => {
                        for(let g = 0 ; g < nTasks.length ; g++){
                            if(nTasks[g] == deleteTaskDiv.dataset.task){
                                nTasks.splice(g, 1);
                            }
                        }
                        deleteTaskDiv.parentElement.remove();
                    });
                }

                const addTask = document.querySelector("#settings-append-task");
                addTask.addEventListener("click", () => {
                    const taskField = document.querySelector("#settings-add-task");
                    
                    let taskItem = document.createElement("li");
                    taskItem.textContent = taskField.value;
                    nTasks.push(taskField.value);

                    let deleteTaskDiv = document.createElement("div");
                    let deleteIcon = document.createElement("span");
                    deleteIcon.innerHTML = "cancel";
                    deleteIcon.classList.add("material-symbols-outlined");
                    deleteTaskDiv.appendChild(deleteIcon);
                    deleteTaskDiv.setAttribute(`data-task`, taskField.value);
                    taskItem.appendChild(deleteTaskDiv);
                    taskList.appendChild(taskItem);

                    console.log("Task input:", taskField.value);
                    console.log("Task list:", taskList);
                    console.log("Tasks:", nTasks);
                });

                const delProject = document.querySelector("#delete-todo");
                delProject.addEventListener("click", () => {
                    projects.deleteTodo(projectid, todos[i].id);
                    setLocalStorage(projects.getProjects());
                    tSettModal.close();
                    DisplayProjectTabs();
                    title.value = "";
                    description.value = "";
                    taskList.replaceChildren();
                    date.value = "";
                });

                const savebtn = document.querySelector("#save-todo");
                savebtn.addEventListener("click", () => {
                    projects.editTodo(projectid, todos[i].id, title.value.trim(), description.value.trim(), nTasks, priority.value, date);
                    console.log(`Saved, new tasks: ${nTasks}`);
                    setLocalStorage(projects.getProjects());
                    tSettModal.close();
                    title.value = "";
                    description.value = "";
                    taskList.replaceChildren();
                    date.value = "";
                });
            });
    } 
    projectGroup.appendChild(todoGroup);
}

function displayTodo(pid, tid){
    console.log(`pid: ${pid}, tid: ${tid}`);
    const contentPage = document.querySelector("#content");
    contentPage.replaceChildren();
    let project = projects.getProject(pid);
    console.log(project);
    let todo = projects.getProjectTodos(pid, tid);
    todo = todo['0'];
    console.log(`Todos: ${todo}`);
    console.log(`Tasks: ${todo.tasks}`);

    console.log("Returned object:", todo);
    console.log("Object keys:", Object.keys(todo));
    console.log("Has tasks:", Object.hasOwn(todo, "tasks"));
    console.log("Tasks:", todo.tasks);

    const projectScope = document.createElement("div");
    projectScope.classList.add("project-scope");
    const projectName = document.createElement("h1");
    const projectDesc = document.createElement("p");
    projectName.textContent = project.name;
    projectDesc.textContent = project.description;
    projectScope.appendChild(projectName);
    projectScope.appendChild(projectDesc);

    const todoContent = document.createElement("div");
    const title = document.createElement("h2");
    const tDesc = document.createElement("p");
    const taskList = document.createElement("ol");
    const priority = document.createElement("p");
    const dueDate = document.createElement("p");

    if(todo.tasks === undefined){
        console.log(todo.tasks)
            console.log("error, tasks not found");
            return;
        }

    if(todo.tasks.length > 0){
        for(let i = 0 ; i < todo.tasks.length ; i++){
            const task = document.createElement("li");
            task.textContent = todo.tasks[i];
            taskList.appendChild(task);
        }
    }

    title.textContent = todo.title;
    tDesc.textContent = todo.description;
    priority.textContent = `Prioriy: ${todo.priority}`;
    dueDate.textContent = `Due date: ${todo.dueDate}`;

    todoContent.appendChild(title);
    todoContent.appendChild(tDesc);
    todoContent.appendChild(taskList);
    todoContent.appendChild(priority);
    todoContent.appendChild(dueDate);

    contentPage.appendChild(projectScope);
    contentPage.appendChild(todoContent);
};