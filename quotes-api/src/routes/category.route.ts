import { Router } from "express";
import * as CategoryController from "../controllers/category.controller.js";

const router: Router = Router();

router.get("/all", CategoryController.findAll);
router.get("/:id", CategoryController.findById);

router.post("/", CategoryController.create);
router.put("/:id", CategoryController.update);
router.delete("/:id", CategoryController.remove);

export default router;
