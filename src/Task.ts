export class Task {
    private _id!: number;
    private _title!: string;
    private _text!: string;
    private _done!: boolean

    constructor(id: number, title: string, text: string, done: boolean) {
        this.id = id;
        this.title = title;
        this.text = text;
        this.done = done;
    }

    set id(id : number) {
        this._id = id;
    }
    
    get id() : number {
        return this._id;
    }
    
    public set title(title : string) {
        this._title = title;
    }
    
    public get title() : string {
        return this._title;
    }
    
    public set text(text : string) {
        this._text = text;
    }
    
    public get text() : string {
        return this._text;
    }
    
    public set done(done : boolean) {
        this._done = done;
    }
    
    public get done() : boolean {
        return this._done;
    }

    /**
     * doneToString
 : string    */
    public doneToString(): string {
        if (this.done) {
            return "(✅ Terminée)";
        } else {
            return "(❌ À faire)";
        }
    }

    public toString(): string {
        return this.id + ". " + this.title + ' :\n' + this.doneToString() + " " + this.text;
    }
}