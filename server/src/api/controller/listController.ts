import queries from "../../db/queries/listQueries.js";
import type { Request,Response } from "express";
const listController = {
    get: async (req:Request, res:Response) =>{    
        if(req.params.id){  
            const result =  await queries.get(req.params.id);
            res.send(result.rows);
        }    
    },
    post: async(req:Request,res:Response) =>{
        const result = await queries.post(req.body);
        res.send(result);
    },
    delete: async (req:Request, res:Response) =>{
        const result = req.params.id? await queries.delete(req.params.id): null;
        res.send(result);
    },
    patch: async (req:Request,res:Response)=>{
        const result = await queries.patch(req.body);
        res.send(result);
    }
}

export default listController