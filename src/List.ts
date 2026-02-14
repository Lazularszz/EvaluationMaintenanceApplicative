import { Task } from "./Task.ts";

export class List {
    private _tasks!: Task[];

    constructor(tasks: Task[]) {
        this.tasks = tasks
    }

    public set tasks(tasks : Task[]) {
        this._tasks = tasks;
    }
    
    public get tasks() : Task[] {
        return this._tasks;
    }

    /**
     * add
task: Task     */
    public add(task: Task) {
        this._tasks.push(task);
    }

    /**
     * list
 : string    */
    public toString(): string {
        let text = 'Voici la liste des taches :\n\n';
        this._tasks.forEach(element => {
            text += element.toString();
        });

        return text;
    }

    public NotDoneToString() : string {
        let text = 'Voici la liste des taches à faire :\n\n';
        this._tasks.forEach(element => {
            if (element.done) {
                text += element.toString();
            }
        });

        return text;
    }
}