import express from "express"
import accountController from "../controller/accountController.js";
const router = express.Router();

router.post("/check", accountController.get);
router.get("/:id",accountController.getID);
router.post("/", accountController.post);
router.patch("/", accountController.patch);
router.delete("/:id", accountController.delete);


export default router