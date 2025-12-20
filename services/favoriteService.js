import Favorite from "../models/favorite.js";
import Produit from "../models/produit.js";

export const addFavorite = async (UserId, ProduitId) => {
    return await Favorite.create({ UserId, ProduitId });
};

export const removeFavorite = async (userId, produitId) => {
    return await Favorite.destroy({ where: { userId, produitId } });
};

export const getFavoritesByUser = async (userId) => {
    return await Favorite.findAll({
        where: { userId },
        include: [Produit] // inclut les infos du produit
    });
};


