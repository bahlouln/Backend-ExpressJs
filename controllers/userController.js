import * as userService from "../services/userService.js";

export const getUsers = async (req, res) => {
  const users = await userService.getAll();
  res.json(users);
};

export const createUser = async (req, res) => {
  const user = await userService.create(req.body);
  res.json(user);
};
