//dataManager.js

import { Projects } from "./projectManager.js";

const projects = new Projects();

export function collectProjects(){

    const storedData = localStorage.getItem("userData");

    if(storedData === null){
        const userData = {
            "projects": []
        };

        localStorage.setItem("userdata", JSON.stringify(userData));

        console.log(userData.projects);
        console.log(projects);
        return userData.projects;
    }
    
    const userData = JSON.parse(storedData);

    console.log(`dadada${userData.projects}`);
    return userData.projects;
};

export function setLocalStorage(projects){
    clearLocalStorage();
    const userData = {
        projects: projects
    };

    localStorage.setItem("userData", JSON.stringify(userData));
};

export function clearLocalStorage(){
    localStorage.clear();
}