import Project from '../logic/project';
import ProjectManager from '../logic/ProjectManager';
import { loadProjectList } from './dom';
import { saveData } from '../logic/storage';

// Handle project modal for creating new projects
export function handleProjectModal () {
    const newProject = document.querySelector('.new-project');
    const modal = document.getElementById('project-modal');
    const form = document.getElementById('project-form');
    const cancelBtn = form.querySelector('.cancel');

    const title = form.querySelector('#title');
    
    // Real-time validation for project title
    title.addEventListener('input', () => {
        title.setCustomValidity('');
        if (!validateProject(title)) {
            form.reportValidity();
        }
    } );

    newProject.addEventListener('click', () => {
        modal.showModal();
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault(); 

        if (title.validity.valid) {
            const project = new Project(title.value);
            ProjectManager.addProject(project);
            saveData();
            loadProjectList();
        } else {
            form.reportValidity();
            return;
        }

        form.reset();
        modal.close();
    });

    cancelBtn.addEventListener('click', () => {
        modal.close();
    });

    // Validate project title: non-empty and unique
    function validateProject(title) {
        if (title.validity.valueMissing) {
            title.setCustomValidity('Title is required');
            return false;
        } else if (ProjectManager.getProject(title.value)) {
            title.setCustomValidity('Project already exists');
            return false;
        }
        return true;
    }
}