import express from "express"
import accountController from "../controller/accountController.js";
const router = express.Router();

router.get("/", accountController.get);
router.post("/", (req,res) =>{
    res.send({data:"Account Created"});
});
router.put("/", (req,res) =>{
    res.send({data:"Account Updated"});
});
router.delete("/", (req,res) =>{
    res.send({data:"Account Deleted"});
});

export default router