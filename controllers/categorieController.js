import * as categorieService from "../services/categorieService.js";

export const getCategories = async (req, res) => {
  const categories = await categorieService.getAll();
  res.json(categories);
};

export const createCategorie = async (req, res) => {
  const categorie = await categorieService.create(req.body);
  res.json(categorie);
};
