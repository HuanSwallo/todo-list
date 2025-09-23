import './css/styles.css';
import Project from './logic/project';
import ProjectManager from './logic/ProjectManager';
import ToDo from './logic/todo';
import { setupEvents, loadUI } from './ui/events';
import { loadData, saveData } from './logic/storage';

document.addEventListener('DOMContentLoaded', () => {
    loadData();

    /* Create default project and a welcome todo if no projects exist */
    if(!ProjectManager.getProject('Default')) {
            const defaultProject = new Project('Default');
            const defaultTodo = new ToDo(
                'Default',
                'Welcome!',
                'This is your first to-do item. Feel free to edit or delete it.',
                new Date().toISOString().split('T')[0],
                'medium',
                false,
            );
            defaultProject.addTodo(defaultTodo);
            ProjectManager.addProject(defaultProject);
            saveData();
    }
    setupEvents();   
    loadUI();
});