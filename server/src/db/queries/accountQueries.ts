import type { Account } from "../../types.js";
import db from "../index.js"
import { v4 as uuidv4 } from 'uuid';
import bcrypt from "bcrypt"

const saltRounds = 10;

const queries = {
    getID: async (id:string) =>{
        const accounts = await db.query('SELECT * FROM account where account_id = $1',[id]);
        return accounts;
    },
    get: async (info:{username:string, password:string}) =>{
        const account = await db.query('SELECT * FROM account WHERE username = $1',[info.username])
        if(await bcrypt.compare(info.password,account.rows[0].password)){
            return account
        }
        else{
            return {rows:[]}
        }
    },
    post: async (account:Account) =>{
        bcrypt.hash(account.password,saltRounds,async function(err,hash){
            const foundAccount = await db.query('SELECT * FROM account WHERE username = $1',[account.username])
            if(foundAccount.rowCount == 0){
                const result = await db.query('INSERT INTO account VALUES ($1, $2, $3)',[uuidv4().replace(/-/g,''), account.username, hash]).catch((err) =>{
                    console.log(err);
                })
                return result
            }
        })
    },
    delete: async(id:string) =>{
        const account = await db.query('DELETE FROM account WHERE account_id = $1',[id]).catch((err) =>{
            console.log(err);
        })
        return account
    },
    patch: async(account:Account) => {
        const cur_account = await db.query('SELECT * FROM account WHERE username = $1',[account.account_id])
        const updatedAccount = await db.query('UPDATE account SET username = $1, password = $2 WHERE account_id = $3',[
            account.username? account.username:cur_account.rows[0].username,
            account.password? account.password:cur_account.rows[0].password,
            account.account_id
        ])
        return updatedAccount;
    }
}

export default queries