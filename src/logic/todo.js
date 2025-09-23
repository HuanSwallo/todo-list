export default class ToDo {
    constructor(parent, title, description, dueDate, priority, isDone = false, id = crypto.randomUUID()) {
        this.parent = parent;
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.isDone = isDone;
        this.id = id;
    }
}