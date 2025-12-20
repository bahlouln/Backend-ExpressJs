import { DataTypes } from "sequelize";
import db from "../config/database.js";
import Categorie from "./categorie.js";

const Produit = db.define("Produit", {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  subtitle: { type: DataTypes.STRING },
  price: { type: DataTypes.FLOAT, allowNull: false },
  image: { type: DataTypes.STRING },
});

Produit.belongsTo(Categorie, { foreignKey: "categorieId" });
Categorie.hasMany(Produit, { foreignKey: "categorieId" });

export default Produit;
