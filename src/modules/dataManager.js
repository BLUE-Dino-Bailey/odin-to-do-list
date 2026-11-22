let userData;

export function collectProjects(){
    if(localStorage.length == 0){
        userData = {"projects": []};
        console.log(userData);
    } else {
    userData.push(JSON.parse(localStorage));
    }
};

export function setLocalStorage(userData){
    localStorage.setItem("userData", userData);
};