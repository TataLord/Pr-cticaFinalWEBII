const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
require('dotenv').config(); // carga src/backend/src/.env (vars de PayPal)

const express = require('express');
const cors = require('cors');
const productosRoutes = require('./routes/productos.routes');
const paypalRoutes = require('./routes/paypal.routes');
const authRoutes = require('./routes/auth.routes');
const emailRoutes = require('./routes/email.routes');
const perfilRoutes = require('./routes/perfil.routes');
const pedidosRoutes = require('./routes/pedidos.routes');
const app = express();

app.use((req, res, next) => {
    console.log(`[REQUEST] ${req.method} ${req.path}`, req.body);
    next();
});

app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use('/api', productosRoutes);
app.use('/api', paypalRoutes);
app.use('/api', authRoutes);
app.use('/api', emailRoutes);
app.use('/api/perfil', perfilRoutes);
app.use('/api', pedidosRoutes);

module.exports = app;