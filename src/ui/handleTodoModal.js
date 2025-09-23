import ProjectManager from '../logic/ProjectManager';
import ToDo from '../logic/todo';
import { loadToDos } from './dom';
import { saveData } from '../logic/storage';

let mode = 'create'; // 'create' or 'edit'
let editingTodo = null; // Reference to the todo being edited
let editingProject = null; // Reference to the project of the todo being edited

// Open the modal in edit mode and pre-fill the form with existing todo data
export function editTodoModal(todo, projectTitle) {
    const modal = document.getElementById('todo-modal');
    const form = document.getElementById('todo-form');

    const title = form.querySelector('#title');
    const description = form.querySelector('#description');
    const dueDate = form.querySelector('#dueDate');
    const priority = form.querySelector('#priority');
    const isDone = form.querySelector('#isDone');
    
    title.value = todo.title;
    description.value = todo.description;
    dueDate.value = todo.dueDate;
    priority.value = todo.priority;
    isDone.checked = todo.isDone;

    mode = 'edit';
    editingTodo = todo;
    editingProject = projectTitle;
        
    modal.showModal();
}

// Handle todo modal for creating and editing todos
export function handleTodoModal () {
    const newTodo = document.querySelector('.new-todo');
    const modal = document.getElementById('todo-modal');
    const form = document.getElementById('todo-form');
    const cancelBtn = form.querySelector('.cancel');

    const title = form.querySelector('#title');
    const description = form.querySelector('#description');
    const dueDate = form.querySelector('#dueDate');
    const priority = form.querySelector('#priority');
    const isDone = form.querySelector('#isDone');

    // Real-time validation to prevent empty titles
    title.addEventListener('input', () => {
        title.setCustomValidity('');
        if(title.validity.valueMissing) {
            title.setCustomValidity('Title is required');
            title.reportValidity();
        }
    });

    // Open modal in create mode
    newTodo.addEventListener('click', () => {
        const currentDate = new Date(); // Set default due date to today
        dueDate.value = currentDate.toISOString().split('T')[0];
        mode = 'create';
        editingTodo = null;
        editingProject = null;
        modal.showModal();
    });

    // Handle form submission for both create and edit modes and save data
    form.addEventListener('submit', (event) => {
        event.preventDefault();

        if(!title.validity.valid) {
            form.reportValidity();
            return;
        }

        // Create mode
        if(mode === 'create') {
            const parent = getParent();
            const todo = new ToDo(
                parent,
                title.value,
                description.value,
                dueDate.value,
                priority.value,
                isDone.checked
            );
            ProjectManager.addTodoToProject(parent, todo);
            loadToDos(parent);
        
        // Edit mode    
        } else if (mode === 'edit') {
            editingTodo.title = title.value;
            editingTodo.description = description.value;
            editingTodo.dueDate = dueDate.value;
            editingTodo.priority = priority.value;
            editingTodo.isDone = isDone.checked;
            loadToDos(editingProject);
        }


        saveData()
        form.reset();
        modal.close();
    });

    cancelBtn.addEventListener('click', () => {
        modal.close();
    })

    // Determine the parent object based on the active project or special tab
    function getParent() {
        const active = document.querySelector('.active');
        if (!active) return 'Default';
        const name = active.dataset.projectTitle || active.dataset.title; // Support both project list and special tabs

        // If user is in a special tab, default to "Default"
        if (['All Tasks', 'Today', 'Upcoming', 'Past'].includes(name)) {
            return 'Default';
        }
        return name;
    }
}