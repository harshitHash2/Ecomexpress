require('dotenv').config();
const bcrypt = require('bcrypt');
const { sequelize, User, Customer, Address, Brand, Category, Product, Store, Cart } = require('../models');

const seed = async () => {
  try {
    await sequelize.sync({ force: true });
    const pass = await bcrypt.hash('password123', 10);
    const admin = await User.create({ name: 'Admin', email: 'admin@ecom.test', password: pass, role: 'superadmin', account_id: 1 });
    const user = await User.create({ name: 'Manager', email: 'manager@ecom.test', password: pass, role: 'admin', account_id: 2 });
    const customer = await Customer.create({ name: 'Customer', email: 'cust@ecom.test', password: pass, phone: '9999999999' });
    const addr = await Address.create({ customerId: customer.id, line1: '123 Main St', city: 'City', latitude: 12.9716, longitude: 77.5946 });
    customer.defaultAddressId = addr.id; await customer.save();
    await Cart.create({ CustomerId: customer.id });

    const brand = await Brand.create({ name: 'Acme', account_id: 1, created_by: admin.id });
    const cat1 = await Category.create({ name: 'Electronics', account_id: 1 });
    const cat2 = await Category.create({ name: 'Apparel', account_id: 1 });

    const p1 = await Product.create({ name: 'Phone', sku: 'PH-001', description: 'Smartphone', price: 299.99, stock: 50, account_id: 1 });
    await p1.setBrand(brand);
    await p1.setCategories([cat1]);

    const store = await Store.create({ name: 'Central Store', code: 'C001', contact: '111222333', account_id: 1 });
    await sequelize.models.Address.create({ storeId: store.id, line1: 'Store Address', city: 'City', latitude: 12.9719, longitude: 77.5937 });

    await store.addProduct(p1);

    console.log('Seed complete');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
