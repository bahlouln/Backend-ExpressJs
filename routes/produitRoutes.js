import express from "express";
import { getProduits, createProduit, getProduitsByCategorie } from "../controllers/produitController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/",protect, getProduits);
router.post("/",protect, createProduit);
// 🔹 Nouvelle route
router.get("/categorie/:categorieId", getProduitsByCategorie);

export default router;
