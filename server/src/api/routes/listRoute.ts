import express from "express"
import listController from "../controller/listController.js";
const router = express.Router();

router.get("/:id", listController.get);
router.post("/",listController.post);
router.patch("/", listController.patch);
router.delete("/:id",listController.delete);

export default router