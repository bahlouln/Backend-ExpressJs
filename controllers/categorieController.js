import * as categorieService from "../services/categorieService.js";
import Categorie from "../models/categorie.js";

export const getCategories = async (req, res) => {
  const categories = await categorieService.getAll();
  res.json(categories);
};

export const createCategorie = async (req, res) => {
    try {
        const categorie = await Categorie.create(req.body);
        res.status(201).json(categorie);
    } catch (error) {
        console.error(error);
        console.error(error.errors);
        res.status(500).json({
            message: error.message,
            error
        });
    }
};
