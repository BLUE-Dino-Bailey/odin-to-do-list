//projectManager.js

export class Projects{
    #projects = [];

    setProjects(userData){
        this.#projects = userData;

        console.log(`userData: ${userData}`);
        console.log("Received:", this.#projects);
        console.log("Is array:", Array.isArray(this.#projects));
    };

    createProject(name, desc){
        if(this.#projects == undefined){
            console.log(`There was an error in creating the project, you may have to reset your data: ${this.#projects}`);
            return
        }

        this.#projects.push(
            {
                "id": this.#projects.length + 1,
                "name": name,
                "description": desc,
                "dateCreated": Date.now(),
                "todos": []
            }
        )
    };

    createTodo(pid, title, description, tasks, priority, dueDate){
        for(let i = 0 ; i < this.#projects.length ; i++){
            if(this.#projects[i].id == pid){
                this.#projects[i].todos.push({
                    "id": this.#projects[i].todos.length + 1,
                    "title": title,
                    "description": description,
                    "tasks": tasks,
                    "completed": false,
                    "priority": priority,
                    "dueDate": dueDate,
                });
            }
        }
    }

    getProjectTodos(pid, tid){
        for(let i = 0 ; i < this.#projects.length ; i++){
            if(this.#projects[i].id == pid){
                for(let k = 0 ; k < this.#projects[i].todos.length ; k++){
                    if(this.#projects[i].todos[k].id == tid){
                        console.log(`getPT: ${this.#projects[i].todos[k]}`);
                        console.log(Array.isArray(this.#projects[i].todos[tid]));
                        console.log("getProjectTodos returned an array");
                        return this.#projects[i].todos[k];
                    }
                }  
            }
        }
        console.log("getProjectTodos returned an empty array");
        return [];
    }

    checkProjectTodos(pid, tid){
        console.log("========================");
        for(let i = 0 ; i < this.#projects.length ; i++){
            if(this.#projects[i].id == pid){
                for(let k = 0 ; k < this.#projects[i].todos.length ; k++){
                    if(this.#projects[i].todos[k].id == tid){
                        console.log(`getPT: ${this.#projects[i].todos[k]}`);
                        console.log(Array.isArray(this.#projects[i].todos[tid]));
                        console.log("getProjectTodos returned an array");
                    }
                }  
            }
        }
        console.log("getProjectTodos returned an empty array");
    }

    getProjectTodos(pid){
        for(let i = 0 ; i < this.#projects.length ; i++){
            if(this.#projects[i].id == pid){
                console.log(this.#projects[i].todos);
                console.log(Array.isArray(this.#projects[i].todos));
                return this.#projects[i].todos;
                
            }
        }
        return [];
    }

    getProject(pid){
        for(let i = 0 ; i < this.#projects.length ; i++){
            if(this.#projects[i].id == pid){
                return this.#projects[i]
                
            }
        }
        return [];
    }

    getProjects(){
        console.log(this.#projects);
        if(this.#projects == undefined){
            return [];
        }
        return this.#projects;

    }
};