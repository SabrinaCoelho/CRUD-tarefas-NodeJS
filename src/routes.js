import { Database } from "./database.js"
import { Task } from "./Task.js";
import { buildRoutePath } from "./utils/build-route-path.js";

const db = new Database();

export const routes = [
    {
        method: "POST",
        path: buildRoutePath("/tasks"),
        handler: (req, res) => {
            const {title, description} = req.body;

            const newTask = new Task(title, description);
            // console.log(newTask)
            const task = db.insert("tasks", newTask);
            return res.writeHead(201).end(JSON.stringify(task));
        }
    },
    {
        method: "GET",
        path: buildRoutePath("/tasks"),
        handler: (req, res) => {
            const {query} = req.query;
            
            const data = db.select("tasks", query ? {
                title: query,
                description: query
            } : null);
           
            return res.writeHead(200).end(JSON.stringify(data));
        }
    },
    {
        method: "PUT",
        path: buildRoutePath("/tasks/:id"),
        handler: (req, res) => {
            //check if id exist BEFORE gets it to change
            const {id} = req.params;
            const {body} = req;
            const data = db.update("tasks", id, body);
            return res.writeHead(200).end(JSON.stringify(data));
        }
    },
    {
        method: "DELETE",
        path: buildRoutePath("/tasks/:id"),
        handler: (req, res) => {
            const {id} = req.params;
            db.delete("tasks", id);
            res.writeHead(204).end();
        }
    },
    {
        method: "PATCH",
        path: buildRoutePath("/tasks/:id/complete"),
        handler: (req, res) => {
            const {id} = req.params;
            const data = db.setTaskComplete("tasks", id);
            res.writeHead(200).end(JSON.stringify(data));
        }
    }
]