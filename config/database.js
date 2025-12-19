import { Sequelize } from "sequelize";

const db = new Sequelize("cafeYN", "root", "", {
  host: "localhost",
  dialect: "mysql", 
  logging: false,
});

export default db;