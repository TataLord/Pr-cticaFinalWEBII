const express = require('express');
const router = express.Router();
const productosController = require('../controllers/productos.controller');
const { requireAdmin, requireAuth } = require('../middlewares/auth.middleware');

router.get('/productos', productosController.getProductos);
router.get('/productos/:id', productosController.getProductoById);
router.post('/productos/stock/reducir', requireAuth, productosController.reducirStock);

router.get('/admin/productos', requireAdmin, productosController.getAllAdmin);
router.post('/admin/productos', requireAdmin, productosController.createProducto);
router.put('/admin/productos/:id', requireAdmin, productosController.updateProducto);
router.delete('/admin/productos/:id', requireAdmin, productosController.deleteProducto);

module.exports = router;
