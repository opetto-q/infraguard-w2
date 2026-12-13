import { Router } from "express";
import * as QuoteController from "../controllers/quote.controller.js";

const router: Router = Router();

router.get("/", QuoteController.findRandomQuote);
router.get("/all", QuoteController.findQuotes);
router.get("/:id", QuoteController.findQuoteById);
router.get("/category/:categoryId", QuoteController.findQuotesByCategory);

router.post("/", QuoteController.createQuote);
router.put("/:id", QuoteController.updateQuote);
router.delete("/:id", QuoteController.removeQuote);

export default router;
