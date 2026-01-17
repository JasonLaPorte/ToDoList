import express from "express";
import cors from "cors"
import env from "dotenv";
import bodyParser from "body-parser";
import account from './api/routes/accountRoute.js'
import category from './api/routes/categoryRoute.js'
import list from './api/routes/listRoute.js'
import task from './api/routes/taskRoute.js'

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
env.config();

const port = process.env.PORT;

app.use('/account', account);

app.use('/category', category);
app.use('/list', list);
app.use('/task', task);

app.listen(port, ()=>{
    console.log('server listening on port ' + port);
})