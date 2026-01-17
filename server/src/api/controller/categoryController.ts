import queries from "../../db/queries/categoryQueries.js";
import type { Request,Response } from "express";
const categoryController = {
    get: async (req:Request, res:Response) =>{
        if(req.params.id){
            const result = await queries.get(req.params.id);
            res.send(result.rows);
        } 
    },
    post: async (req:Request, res:Response) =>{
        const result = await queries.post(req.body);
        res.send(result? result.rows[0]: result)
    },
    patch: async (req:Request,res:Response) =>{
        const result = await queries.patch(req.body);
        res.send(result)
    },
    delete: async (req:Request, res:Response) =>{
        const result = req.params.id && req.params.none_id? await queries.delete(req.params.id,req.params.none_id): null;
        res.send(result);
    },
}

export default categoryController