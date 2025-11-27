import express from "express";
import cors from "cors"
import env from "dotenv";
import account from './src/api/routes/accountRoute.js'

const app = express();


app.use(cors());
env.config();

const port = process.env.PORT;

app.use('/account', account);

app.listen(port, ()=>{
    console.log('server listening on port ' + port);
})