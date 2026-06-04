const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middlewares/auth.middleware');
const { getMisPedidos, crearPedido } = require('../controllers/pedidos.controller');

router.get('/pedidos', requireAuth, getMisPedidos);
router.post('/pedidos', requireAuth, crearPedido);

module.exports = router;
