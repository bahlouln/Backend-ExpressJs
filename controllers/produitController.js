import * as produitService from "../services/produitService.js";

export const getProduits = async (req, res) => {
  const produits = await produitService.getAll();
  res.json(produits);
};

export const createProduit = async (req, res) => {
  const produit = await produitService.create(req.body);
  res.json(produit);
};
// 🔹 Nouvelle fonction
export const getProduitsByCategorie = async (req, res) => {
  const { categorieId } = req.params;
  const produits = await produitService.getByCategorie(categorieId);
  res.json(produits);
};