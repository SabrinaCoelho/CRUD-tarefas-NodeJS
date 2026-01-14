import fs from "node:fs/promises";

import {parse} from "../../node_modules/csv-parse/lib/sync.js"
import { Database } from "../database.js";
import { Task } from "../Task.js";

const filePath = new URL("../new-tasks.csv", import.meta.url);
const db = new Database();

const content = await fs.readFile(filePath)
const parseado = parse(content,  {
    columns: true, // Use the first row as headers
    skip_empty_lines: true // Ignore blank lines
  }
)

parseado.forEach(
  async ({title, description}) => {
    const newTask = new Task(title, description)
    //db.insert("tasks", newTask);
    await postTask(newTask);
});
  



async function postTask(newTask){
  const res = await fetch("http://localhost:3334/tasks", {
    method: "POST",
    body: JSON.stringify(newTask),
    headers: {
      "Content-type": "application/json"
    }
  })

  const data = await res.json();
  console.log(data);
}
