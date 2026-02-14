import { List } from "./List.ts";
import { Task } from "./Task.ts";
import { Saisie } from "./Saisie.ts";

export class TaskManager {
    private _list!: List;
    private _stayPls!: boolean;

    constructor() {
        this.list = new List([]);
        this.stayPls = true;
    }
    
    public set list(list : List) {
        this._list = list;
    }
    
    public get list() : List {
        return this._list;
    }

    public set stayPls(stayPls : boolean) {
        this._stayPls = stayPls;
    }

    public get stayPls() : boolean {
        return this._stayPls;
    }

    /**
     * startApp
 : void    */
    public startApp(): void {
        console.log("Bienvenue dans l'application de gestion des taches.");
        while (this.stayPls) {
            console.log("Que souhaitez-vous faire ?");
            console.log("1. Ajouter une tache\n2. Lister les taches\n3. Marquer une tache comme terminée\n 4. Quitter\n");
            const act = Saisie.litEntier("Entrez 1, 2, 3, ou 4 selon l'action désirée : ");
            switch (act) {
                case 1: this.addTask();
                    break;
                case 2: this.list.toString();
                    break;
                case 3: this.markAsDone();
                    break;
                case 4: this.stayPls = false;
                    break;
                default:
                    break;
            }
            
        }
    }

    /**
     * addTask
     */
    public addTask() {
        const id = this._list.tasks.length + 1;
        const title = Saisie.litChaine("Donnez un titre à la nouvelle tache : ");
        const text = Saisie.litChaine("Décrivez votre nouvelle tache : ");
        let correct = false;
        let saisie;
        do {
            saisie = Saisie.litChaine("Votre tache est-elle terminée ? (O ou N)");
            saisie = saisie.trim().toLowerCase();
            if (saisie === "o" || saisie === "n") {
                correct = true;
            } else {
                correct = false;
                console.log("Choix invalide\n");
            }
        } while (!correct);
        let done;
        if (saisie === "o") {
            done = true;
        } else {
            done = false;
        }

        const task = new Task(id, title, text, done);
        this.list.add(task);
        console.log("Tache créée avec succès !");
        return;
    }

    /**
     * markAsDone
     */
    public markAsDone() {
        this.list.NotDoneToString();
        let correct = false;
        let saisie;
        do {
            saisie = Saisie.litEntier("Entrez l'id de la tache que vous souhaitez marquer comme terminée : ");
            let listId: number[] = [];
            this.list.tasks.forEach(element => {
                if (!element.done) {
                    listId.push(element.id);
                }
            });
            if (listId.includes(saisie)) {
                correct = true;
            } else {
                correct = false;
                console.log("Choix invalide\n");
            }
        } while (!correct);
        this.list.tasks[saisie].done = true;
        console.log("Tache marquée comme terminée !");
    }
}