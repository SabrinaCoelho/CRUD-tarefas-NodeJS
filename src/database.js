import fs from "node:fs/promises";

const databasePath = new URL("db.json", import.meta.url);

export class Database{
    constructor(){
        fs.readFile(databasePath, "utf8")
        .then(
            data => {
                this.#database = JSON.parse(data);
            }
        )
        .catch(
            err => this.#persist()
        )
    }

    #database = {};

    #persist(){
        fs.writeFile(databasePath, JSON.stringify(this.#database));
    }

    insert(table, data){
        //se ja existe essa "linha" na tabela
        if(this.#database[table]){//if not null
            this.#database[table].push(data);
        }else{//create the "row"
            this.#database[table] = [data];
        }

        //persist
        this.#persist();

        return data;
    }

    select(table, query){
        let data = this.#database[table] ?? [];
        if(query){
            data = data.filter(
                row => {
                    return Object.entries(query).some(
                        ([key, value]) => row[key].toLowerCase().includes(value.toLowerCase())
                    )
                    
                }
            )
        }
        return data;
    }

    update(table, id, data){
        //check if ID exist
        const rowIndex = this.#database[table].findIndex(
            row => row.id === id
        )
        if(rowIndex > -1){
            const prev = this.#database[table][rowIndex];
            
            this.#database[table][rowIndex] = {
                ...prev,
                ...data,
                updated_at: new Date()
            }
            this.#persist();
        }

        return this.#database[table][rowIndex];
    }
    delete(table, id){
        const rowIndex = this.#database[table].findIndex(
            row => row.id === id
        )
        if(rowIndex > -1){
            this.#database[table].splice(rowIndex, 1);
            this.#persist();
        }
    }
    setTaskComplete(table, id){
        const rowIndex = this.#database[table].findIndex(
            row => row.id === id
        )
        let data = null;
        if(rowIndex > -1){
            data = this.#database[table][rowIndex];
            data.completed_at = new Date();
            this.#persist();
        }
        return data;
    }
}