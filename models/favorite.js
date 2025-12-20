import { DataTypes } from "sequelize";
import db from "../config/database.js";
import Produit from "./produit.js";
import User from "./user.js";

const Favorite = db.define("Favorite", {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    }
}, {
    indexes: [
        { unique: true, fields: ['UserId', 'ProduitId'] }
    ]
});


User.hasMany(Favorite, { foreignKey: { allowNull: false } });
Favorite.belongsTo(User);

Produit.hasMany(Favorite, { foreignKey: { allowNull: false } });
Favorite.belongsTo(Produit);
export default Favorite;