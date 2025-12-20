import { DataTypes } from "sequelize";
import db from "../config/database.js";

const Categorie = db.define("Categorie", {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull: false },
  icon: { type: DataTypes.STRING }
});

export default Categorie;
