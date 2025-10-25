const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Customer, Address, Cart } = require('../models');
require('dotenv').config();

const register = async (req, res, next) => {
  try {
    const { name, email, password, phone, address } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'Missing fields' });
    const existing = await Customer.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: 'Email already used' });
    const hashed = await bcrypt.hash(password, 10);
    const customer = await Customer.create({ name, email, password: hashed, phone });
    if (address) {
      const addr = await Address.create({ customerId: customer.id, ...address });
      customer.defaultAddressId = addr.id;
      await customer.save();
    }
    await Cart.create({ CustomerId: customer.id });
    const token = jwt.sign({ id: customer.id, role: 'customer' }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
    res.status(201).json({ token, customer: { id: customer.id, name: customer.name, email: customer.email } });
  } catch (err) { next(err); }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const customer = await Customer.findOne({ where: { email } });
    if (!customer) return res.status(401).json({ message: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, customer.password);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: customer.id, role: 'customer' }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
    res.json({ token, customer: { id: customer.id, name: customer.name, email: customer.email } });
  } catch (err) { next(err); }
};

const me = async (req, res, next) => {
  try {
    const customer = await Customer.findByPk(req.customer.id, { include: Address });
    res.json(customer);
  } catch (err) { next(err); }
};

const updateAddress = async (req, res, next) => {
  try {
    const addr = await Address.findOne({ where: { id: req.params.addressId, customerId: req.customer.id } });
    if (!addr) return res.status(404).json({ message: 'Address not found' });
    await addr.update(req.body);
    res.json(addr);
  } catch (err) { next(err); }
};

module.exports = { register, login, me, updateAddress };
