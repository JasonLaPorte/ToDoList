import categoryController from '../../api/controller/categoryController.js';
import type { List } from '../../types.js';
import db from '../index.js'
import { v4 as uuidv4 } from 'uuid';

const queries = {
    get: async (id:string) =>{
        const lists = await db.query('SELECT * FROM list WHERE account_id = $1',[id]);
        return lists;
    },
    post: async (list:{title:string, account_id:string}) =>{
        const newList = await db.query('INSERT INTO list VALUES ($1, $2, $3) RETURNING list_id',[uuidv4().replace(/-/g,''), list.account_id, list.title]).catch((err) =>{
            console.log(err);
        });
        newList?.rows[0].list_id
        await db.query('INSERT INTO category VALUES ($1, $2, $3)',[uuidv4().replace(/-/g,''), newList?.rows[0].list_id, 'none']).catch((err) =>{
            console.log(err);
        })
        return newList
    },
    delete: async(id:string) =>{
        await db.query('DELETE FROM task WHERE list_id = $1',[id])
        await db.query('DELETE FROM category WHERE list_id = $1',[id])
        const list = await db.query('DELETE FROM list WHERE list_id = $1',[id]).catch((err) =>{
            console.log(err);
        })
        return list
    },
    patch: async(list:List) =>{
        const updated_list = await db.query('UPDATE list SET title = $1 WHERE list_id = $2',[
            list.title,
            list.list_id
        ])
        return updated_list;
    }
}

export default queries