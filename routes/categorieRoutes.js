import express from "express";
import { getCategories, createCategorie } from "../controllers/categorieController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getCategories);
router.post("/", createCategorie);

export default router;
    