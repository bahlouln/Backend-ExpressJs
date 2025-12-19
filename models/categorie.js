import { DataTypes } from "sequelize";
import db from "../config/database.js";

const Categorie = db.define("Categorie", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING, allowNull: false },
  icon: { type: DataTypes.STRING }
});

export default Categorie;
