import queries from "../../db/queries/accountQueries.js";
import type { Request,Response } from "express";

const accountController = {
    get: async (req:Request,res:Response) =>{
        const result = await queries.get(req.body);
        res.send(result.rows[0]);
    },
    getID: async (req:Request,res:Response) =>{
        const result = await queries.getID(req.params.id? req.params.id :"")
        res.send(result.rows[0])
    },
    post: async (req:Request, res:Response) =>{
        const result = await queries.post(req.body);
        res.send(result);
    },
    delete: async (req:Request, res:Response) =>{
        const result = req.params.id? await queries.delete(req.params.id): null;
        res.send(result);
    },
    patch: async(req:Request,res:Response)=>{
        const result = await queries.patch(req.body);
        res.send(result);
    }
}

export default accountController