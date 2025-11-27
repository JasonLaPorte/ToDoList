import queries from "../../db/queries/accountQueries.js";

const accountController = {
    get: async (req, res) =>{
        const result = await queries.getAll();
        res.send(result.rows);
    }
}

export default accountController