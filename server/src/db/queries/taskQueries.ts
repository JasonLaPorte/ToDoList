import type { Task } from '../../types.js';
import db from '../index.js'
import { v4 as uuidv4 } from 'uuid';
const queries = {
    getAll: async () =>{
        const tasks = await db.query('SELECT * FROM task');
        return tasks;
    },
    get: async (id:string) =>{
        const tasks = await db.query('SELECT * FROM task WHERE list_id = $1 OR category_id = $1',[id]);
        return tasks;
    },
    post: async(task:Task) =>{
        const newTask = await db.query('INSERT INTO task VALUES ($1, $2, $3, $4,$5,$6)',[uuidv4().replace(/-/g,''), task.category_id, task.title, task.description,task.due_date,task.list_id]).catch((err) =>{
            console.log(err);
        })
        return newTask
    },
    patch: async (task:Task) =>{
        const updated_task = await db.query('UPDATE task SET title = $1, description = $2, due_date = $3, category_id = $4 WHERE task_id = $5',[
            task.title,
            task.description,
            task.due_date? task.due_date : null,
            task.category_id,
            task.task_id
        ])
        return updated_task;
    },
    delete: async(id:string) =>{
        const task = await db.query('DELETE FROM task WHERE task_id = $1',[id]).catch((err) =>{
            console.log(err);
        })
        return task
    },
}

export default queries