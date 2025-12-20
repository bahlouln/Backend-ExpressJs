import express from "express";
import { addFavorite, removeFavorite, getFavorites } from "../controllers/favoriteController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// 🔒 toutes les routes sont protégées par JWT
router.post("/", protect, addFavorite);
router.delete("/", protect, removeFavorite);
router.get("/", protect, getFavorites);

export default router;
