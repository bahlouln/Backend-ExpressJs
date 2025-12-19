import User from "../models/user.js";

export const getAll = () => User.findAll();
export const create = (data) => User.create(data);
export const getByEmail = (email) => User.findOne({ where: { email } });
