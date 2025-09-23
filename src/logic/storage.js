import ProjectManager from './ProjectManager.js';
import Project from './project.js';
import ToDo from './todo.js';

const STORAGE_KEY = 'todoAppData'; // Key to store/retrieve data from localStorage

export function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ProjectManager.getAllProjects())); // Save all projects and their todos as a JSON string
}

export function loadData() {
    const data = localStorage.getItem(STORAGE_KEY); // Retrieve data from localStorage
    if (!data) return;

    const parsedData = JSON.parse(data); // Parse the JSON string back into an object

    // Reconstruct Project and ToDo instances from the parsed data
    parsedData.forEach(projectData => {
        const project = new Project(projectData.title);

        projectData.todoList.forEach(todoData => {
            const todo = new ToDo(
                project.title,
                todoData.title,
                todoData.description,
                todoData.dueDate,
                todoData.priority,
                todoData.isDone
            );
            project.addTodo(todo);
        });

        ProjectManager.addProject(project);
    });

}