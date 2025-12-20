import * as favoriteService from "../services/favoriteService.js";

export const addFavorite = async (req, res) => {
    try {
        const { produitId } = req.body;
        const userId = req.user.id;
        const favorite = await favoriteService.addFavorite(userId, produitId);
        res.json({ message: "✅ Produit ajouté aux favoris", favorite });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

export const removeFavorite = async (req, res) => {
    try {
        const { produitId } = req.body;
        const userId = req.user.id;
        await favoriteService.removeFavorite(userId, produitId);
        res.json({ message: "❌ Produit retiré des favoris" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

export const getFavorites = async (req, res) => {
    try {
        const userId = req.user.id;
        const favorites = await favoriteService.getFavoritesByUser(userId);
        res.json(favorites);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};