import type { Category } from '../../types.js';
import db from '../index.js'
import { v4 as uuidv4 } from 'uuid';

const queries = {
    get: async (id:string) =>{
        const category = await db.query('SELECT * FROM category WHERE list_id = $1',[id]);
        return category;
    },
    post: async (category:Category) =>{
        const newCategory = await db.query('INSERT INTO category VALUES ($1, $2, $3)',[uuidv4().replace(/-/g,''), category.list_id, category.title]).catch((err) =>{
            console.log(err);
        })
        return newCategory
    },
    patch: async (category:Category) =>{
        const updated_category = await db.query('UPDATE category SET title = $1 WHERE category_id = $2',[
            category.title,
            category.category_id
        ])
        return updated_category;
    },
    delete: async(id:string,none_id:string) =>{
        await db.query('UPDATE task SET category_id = $1 WHERE category_id = $2',[none_id,id])

        const category = await db.query('DELETE FROM category WHERE category_id = $1',[id]).catch((err) =>{
            console.log(err);
        })
        return category
    },
}

export default queries