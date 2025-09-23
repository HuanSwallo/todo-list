import ProjectManager from '../logic/ProjectManager';
import { saveData } from '../logic/storage';
import { editTodoModal } from './handleTodoModal';

// Setup navigation event listeners
export function setupNav () {
    document.querySelectorAll('.nav .project-item').forEach((item) => {
        item.addEventListener('click', () => {
            document.querySelectorAll('.project-item').forEach((i) => i.classList.remove('active'));
            item.classList.add('active');
            const name = item.dataset.title;
            loadToDos(name);
        });
    });
}

// Load and display the list of projects
export function loadProjectList() {
    const projectList = document.getElementById('project-list');
    projectList.innerHTML = '';

    ProjectManager.getAllProjects().forEach((project) => {
        const li = document.createElement('li');
        li.classList.add('project-item');
        li.dataset.projectTitle = project.title;

        const liSpan = document.createElement('span');
        liSpan.textContent = project.title;
        li.appendChild(liSpan);

        // Prevent deletion of the default project
        if (project.title !== 'Default') {
            const deleteBtn = document.createElement('button');
            deleteBtn.classList.add('remove-project');
            li.appendChild(deleteBtn);

            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation(); // Prevent triggiering the parent element's click event
                ProjectManager.deleteProject(project.title);
                saveData();
                loadProjectList();
                loadToDos('All Tasks');
            });
        }

        li.addEventListener('click', () => {
            document.querySelectorAll('.project-item').forEach((item) => item.classList.remove('active'));
            li.classList.add('active');
            document.querySelector('.project-title .title-text').textContent = project.title;
            loadToDos(project.title);
        });

        projectList.appendChild(li);
    });
}

// Load and display todos based on the selected project or special tab
export function loadToDos(name) {
    let todos = [];

    switch (name) {
        case 'All Tasks':
            todos = ProjectManager.getAllTodos();
            break;
        case 'Today':
            todos = ProjectManager.getTodayTodos();
            break;
        case 'Upcoming':
            todos = ProjectManager.getUpcomingTodos();
            break;
        case 'Past':
            todos = ProjectManager.getPastTodos();
            break;
        default:
            const project = ProjectManager.getProject(name);
            if (project) {
                todos = project.todoList;
            }              
    }

    document.querySelector('.project-title .title-text').textContent = name;
    createTodoList(todos, name);
}

// Create and display the list of todos in the DOM
export function createTodoList(todos, projectName) {
    const todoList = document.getElementById('todo-list');
    todoList.innerHTML = '';

    todos.forEach((todo) => {
        const li = document.createElement("li");
        li.classList.add('todo-item');

        // Column 1
        const doneBtn = document.createElement('button');
        doneBtn.classList.add('todo-done')
        if(todo.isDone) doneBtn.classList.add('done');

        doneBtn.addEventListener('click', () => {
            ProjectManager.toggleTodoFromProject(todo.parent, todo.id);
            saveData();
            todo.isDone = !todo.isDone; // update local copy 
            // toggle DOM 
            doneBtn.classList.toggle('done'); // toggle button style
            titleSpan.style.textDecoration = todo.isDone ? 'line-through' : 'none';
            description.style.textDecoration = todo.isDone ? 'line-through' : 'none';
            bottomRow.style.textDecoration = todo.isDone ? 'line-through' :'none'; 
        });

        // Column 2
        const infoDiv = document.createElement('div');
        infoDiv.classList.add('todo-info');

        // Row 1
        const topRow = document.createElement('div');
        topRow.classList.add('todo-topRow');

        const titleSpan = document.createElement('span');
        titleSpan.classList.add('todo-title');
        titleSpan.textContent = todo.title;
        if (todo.isDone) titleSpan.style.textDecoration = 'line-through';

        const btns = document.createElement('div');
        btns.classList.add('todo-btns');

        const editBtn = document.createElement('button');
        editBtn.classList.add('todo-edit');

        editBtn.addEventListener('click', () => {
            editTodoModal(todo, todo.parent); // Open modal in edit mode
        });

       const deleteBtn = document.createElement('button');
        deleteBtn.classList.add('todo-delete');
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            ProjectManager.removeTodoFromProject(todo.parent, todo.id);
            saveData();
            loadToDos(projectName);
        });

        btns.appendChild(editBtn);
        btns.appendChild(deleteBtn);

        topRow.appendChild(titleSpan);
        topRow.appendChild(btns);

        // Row 2
        const description = document.createElement('div');
        description.classList.add('todo-desc');
        description.textContent = todo.description;
        if(todo.isDone) description.style.textDecoration = 'line-through';

        // Row 3
        const bottomRow = document.createElement('div');
        bottomRow.classList.add('todo-bottomRow');
        if(todo.isDone) bottomRow.style.textDecoration = 'line-through';

        const dateSpan = document.createElement('span');
        dateSpan.classList.add('todo-date');
        dateSpan.textContent = `Due: ${todo.dueDate}`;
        
        const prioritySpan = document.createElement('span');
        prioritySpan.classList.add('todo-priority', todo.priority); // Add class based on priority (low, medium, high)
        prioritySpan.textContent = todo.priority;

        bottomRow.appendChild(dateSpan);
        bottomRow.appendChild(prioritySpan);
        
        infoDiv.appendChild(topRow);
        infoDiv.appendChild(description);
        infoDiv.appendChild(bottomRow);

        li.appendChild(doneBtn);
        li.appendChild(infoDiv);

        todoList.appendChild(li);
    
    });
}

