import { DataTypes } from "sequelize";
import db from "../config/database.js";
import bcrypt from "bcryptjs";

const User = db.define("User", {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  avatar: { type: DataTypes.STRING },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, unique: true, allowNull: false },
  password: { type: DataTypes.STRING, allowNull: false }
});

// Hook pour hasher le mot de passe avant sauvegarde
User.beforeCreate(async (user) => {
  user.password = await bcrypt.hash(user.password, 10);
});

export default User;
