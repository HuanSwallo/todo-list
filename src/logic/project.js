export default class Project {
    constructor(title, todoList = []){
        this.title = title;
        this.todoList = todoList;
    }

    addTodo(todo) {
        this.todoList.push(todo);
    }

    removeTodo(id) {
        const index = this.todoList.findIndex((todo) => Number(todo.id) === Number(id));
        this.todoList.splice(index, 1);
    }

    toggleTodo(id) {
        const todo = this.todoList.find((todo) => Number(todo.id) === Number(id));
        if (todo) todo.isDone = !todo.isDone;
    }
}