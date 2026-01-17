import express from "express"
import taskController from "../controller/taskController.js";
const router = express.Router();

router.get("/:id", taskController.get);
router.post("/", taskController.post);
router.patch("/", taskController.patch);
router.delete("/:id", taskController.delete);

export default router