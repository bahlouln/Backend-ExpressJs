import Categorie from "../models/categorie.js";

export const getAll = () => Categorie.findAll();
export const create = (data) => Categorie.create(data);
