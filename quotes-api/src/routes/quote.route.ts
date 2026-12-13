import { Router } from "express";
import * as QuoteController from "../controllers/quote.controller.js";

const router: Router = Router();

router.get("/", QuoteController.findRandom);
router.get("/all", QuoteController.findAll);
router.get("/category/:categoryId", QuoteController.findByCategory);
router.get("/:id", QuoteController.findById);

router.post("/", QuoteController.create);
router.put("/:id", QuoteController.update);
router.delete("/:id", QuoteController.remove);

export default router;
