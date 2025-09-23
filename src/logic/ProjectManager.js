import Project from './project';

class ProjectManager {
    constructor () {
        this.projectList = [];
    }

    addProject(project) {
        this.projectList.push(project);
    }

    deleteProject(title) {
        const index = this.projectList.findIndex(
            (project) => project.title === title
        );
        this.projectList.splice(index, 1);
    }

    getProject(title) {
        const project = this.projectList.find((project) => project.title === title);
        return project;
    }

    getAllProjects() {
        return this.projectList;
    }

    addTodoToProject(title, todo) {
        const project = this.getProject(title);
        project.addTodo(todo);
    }

    removeTodoFromProject(title, id) {
        this.getProject(title).removeTodo(id);
    }

    toggleTodoFromProject(title, id) {
        this.getProject(title).toggleTodo(id);
    }

    getAllTodos() {
        return this.getAllProjects().flatMap(project => project.todoList); // Takes all arrays of todos and flattens them into one array
    }

    getTodayTodos() {
        const today = new Date().toISOString().split('T')[0]; // Get today's date in YYYY-MM-DD format (Originally has date with time, but we only need date)
        return this.getAllTodos().filter(todo => todo.dueDate === today); // Filter todos that are due today
    }

    getUpcomingTodos() {
        const today = new Date().toISOString().split('T')[0];
        return this.getAllTodos().filter(todo => todo.dueDate > today); // Check for dates greater than today using lexicographical comparison
    }

    getPastTodos() {
        const today = new Date().toISOString().split('T')[0];
        return this.getAllTodos().filter(todo => todo.dueDate < today); // Check for dates less than today using lexicographical comparison
    }
}

export default new ProjectManager();