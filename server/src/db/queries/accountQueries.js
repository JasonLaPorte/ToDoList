import db from '../index.js'

const queries = {
    getAll: async () =>{
        const accounts = await db.query('SELECT * FROM account');
        return accounts;
    },
}

export default queries