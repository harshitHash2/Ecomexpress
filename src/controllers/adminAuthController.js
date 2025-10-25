const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { User } = require("../models");
require("dotenv").config();

const register = async (req, res, next) => {
  try {
    console.log(req.body);
    const { name, email, password, account_id } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ message: "Missing fields" });

    const existing = await User.findOne({ where: { email } });
    if (existing)
      return res.status(400).json({ message: "Email already used" });
    const hashed = await bcrypt.hash(password, 10);

    console.log(hashed);
    const user = await User.create({
      name,
      email,
      password: hashed,
      account_id,
    });
    console.log(user);
    user.account_id = user.id;
    await user.save();
    res.status(201).json({ id: user.id, email: user.email, name: user.name });
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });
    const ok = await bcrypt.compare(password, user.password);
    console.log(ok);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });
    const token = jwt.sign(
      { id: user.id, role: user.role }, process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
    );
    res.json({
      token: token,
      user: { id: user.id, email: user.email, name: user.name },
    });
  } catch (err) {
    next(err);
  }
};

const listUsers = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page || 1);
    const limit = parseInt(req.query.limit || 10);
    const offset = (page - 1) * limit;
    console.log(offset)
    const { count, rows } = await User.findAndCountAll({
      limit,
      offset,
      attributes: ["id", "name", "email", "role", "createdAt"],
    });
    res.json({
      total: count,
      page,
      totalPages: Math.ceil(count/limit),
      items: rows,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login, listUsers };
