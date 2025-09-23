import { loadProjectList, loadToDos, setupNav } from './dom';
import { handleProjectModal } from './handleProjectModal';
import { handleTodoModal } from './handleTodoModal';

export function setupEvents () {
    setupNav();
    handleProjectModal();
    handleTodoModal();
}

export function loadUI () {
    loadProjectList();
    loadToDos('All Tasks'); // Load all tasks by default
}