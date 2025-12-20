import "dotenv/config";
import express from "express";
import path from "path";
import { Sequelize } from "sequelize";

import produitRoutes from "./routes/produitRoutes.js";
import categorieRoutes from "./routes/categorieRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import favoriteRoutes from "./routes/favoriteRoutes.js";

import db from "./config/database.js";

const app = express();
app.use(express.json());

// Static uploads
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// Routes
app.use("/produits", produitRoutes);
app.use("/categories", categorieRoutes);
app.use("/users", userRoutes);
app.use("/auth", authRoutes);
app.use("/favorites", favoriteRoutes);

const PORT = process.env.PORT || 3000;

async function ensureDatabaseExists() {
    const DB_NAME = process.env.DB_NAME;
    const DB_USER = process.env.DB_USER;
    const DB_PASS = process.env.DB_PASS ?? "";
    const DB_HOST = process.env.DB_HOST || "127.0.0.1";
    const DB_PORT = Number(process.env.DB_PORT || 3306);

    if (!DB_NAME) throw new Error("DB_NAME is missing in .env");

    // Connexion "admin" sans base (pour pouvoir créer la DB)
    const adminSequelize = new Sequelize("", DB_USER, DB_PASS, {
        host: DB_HOST,
        port: DB_PORT,
        dialect: "mysql",
        logging: false,
    });

    try {
        await adminSequelize.authenticate();

        // utf8mb4 conseillé
        await adminSequelize.query(
            `CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\`
       CHARACTER SET utf8mb4
       COLLATE utf8mb4_general_ci;`
        );

        console.log(`✅ Database ready: ${DB_NAME}`);
    } finally {
        await adminSequelize.close();
    }
}

async function bootstrap() {
    try {
        await ensureDatabaseExists();

        // Connexion DB + sync tables
        await db.authenticate();
        console.log("✅ MySQL connected (Sequelize)");

        await db.sync({ alter: true });
        console.log("✅ Tables synchronisées avec la base MySQL");

        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error("❌ Boot error:", err);
        process.exit(1);
    }
}

bootstrap();
