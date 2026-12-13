import { Router } from "express";
import * as CategoryController from "../controllers/category.controller.js";

const router: Router = Router();

router.get("/all", CategoryController.findCategories);
router.get("/:id", CategoryController.findCategoryById);

router.post("/", CategoryController.createCategory);
router.put("/:id", CategoryController.updateCategory);
router.delete("/:id", CategoryController.removeCategory);

export default router;
