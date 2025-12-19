import express from "express";
import produitRoutes from "./routes/produitRoutes.js";
import categorieRoutes from "./routes/categorieRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import authRoutes from "./routes/authRoutes.js";
// Import Sequelize et les modèles
import db from "./config/database.js";
import path from "path";
const app = express();
app.use(express.json());

// Routes
app.use("/produits", produitRoutes);
app.use("/categories", categorieRoutes);
app.use("/users", userRoutes);
app.use("/auth", authRoutes);
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
// Synchronisation automatique des tables
db.sync({ alter: true })   // alter = ajuste les colonnes sans supprimer les données
  .then(() => {
    console.log("✅ Tables synchronisées avec la base MySQL");

    const PORT = 3000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error("❌ Erreur de synchronisation :", err);
  });
