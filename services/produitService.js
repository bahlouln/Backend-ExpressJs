import Produit from "../models/produit.js";

export const getAll = () => Produit.findAll();
export const getById = (id) => Produit.findByPk(id);
export const create = (data) => Produit.create(data);
export const update = (id, data) => Produit.update(data, { where: { id } });
export const remove = (id) => Produit.destroy({ where: { id } });
export const getByCategorie = (categorieId) => 
  Produit.findAll({ where: { categorieId } });