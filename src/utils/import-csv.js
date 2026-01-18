import fs from "node:fs";

import { parse } from "csv-parse";
import { Database } from "../database.js";
import { Task } from "../Task.js";

const filePath = new URL("../new-tasks.csv", import.meta.url);
const db = new Database();

const fileStream = fs.createReadStream(filePath);

const cvsParse = parse({
    columns: true, // Use the first row as headers
    skip_empty_lines: true, // Ignore blank lines
    trim: true,
})

const content = fileStream.pipe(cvsParse)

try {
  for await (const record of content) {
    const {title, description} = record;
    const newTask = new Task(title, description);
    try {
      const res = await postTask(newTask);
      const data = await res.json();
      console.log("processado: ", newTask)
    } catch (error) {
      console.log("Erro em", newTask)
    }
  }
} catch (error) {
  console.log("Erro na Stream", error.message)
}
  
function postTask(newTask){
  return fetch("http://localhost:3334/tasks", {
    method: "POST",
    body: JSON.stringify(newTask),
    headers: {
      "Content-type": "application/json"
    }
  })
}
