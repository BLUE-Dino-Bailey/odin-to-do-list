import "./css/styles.css";
import { collectProjects } from "./modules/dataManager.js";

collectProjects();

const mProjectModalBtn = document.querySelector("#mProject");
const cProjectModalBtn = document.querySelector("#closeModal");

mProjectModalBtn.addEventListener("click", () => {
    const modal = document.querySelector("#m-project-modal");
    modal.showModal();
});

cProjectModalBtn.addEventListener("click", () => {
    const modal = document.querySelector("#m-project-modal");
    modal.close();
});