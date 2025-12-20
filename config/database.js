import { Sequelize } from "sequelize";

const required = (key) => {
    const v = process.env[key];
    if (v === undefined) throw new Error(`Missing env var: ${key}`);
    return v;
};

const db = new Sequelize(required("DB_NAME"), required("DB_USER"), process.env.DB_PASS ?? "", {
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT || 3306),
    dialect: "mysql",
    logging: false,
});

export default db;
