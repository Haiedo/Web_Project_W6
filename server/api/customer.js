const express = require('express');
const router = express.Router();
const CategoryDAO = require('../models/CategoryDAO');
const ProductDAO = require('../models/ProductDAO');

router.get('/categories', async (req, res) => {
  const categories = await CategoryDAO.selectAll();
  res.json(categories);
});

router.get('/products/new', async (req, res) => {
  const products = await ProductDAO.selectTopNew(3);
  res.json(products);
});

router.get('/products/hot', async (req, res) => {
  const products = await ProductDAO.selectTopHot(3);
  res.json(products);
});

router.get('/products/:id', async (req, res) => {
  const product = await ProductDAO.selectByID(req.params.id);
  res.json(product);
});

module.exports = router;