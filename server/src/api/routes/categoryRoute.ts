import express from "express"
import categoryController from "../controller/categoryController.js";
const router = express.Router();

router.get("/:id", categoryController.get);
router.post("/", categoryController.post);
router.patch("/", categoryController.patch);
router.delete("/:id/:none_id", categoryController.delete);

export default router