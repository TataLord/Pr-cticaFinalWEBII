const productoModel = require('../models/producto.model');

const getProductos = (req, res) => {
    productoModel.getAll((err, productos) => {
        if (err) {
            console.error('Error al obtener productos:', err);
            return res.status(500).json({ error: 'Error al obtener productos' });
        }
        res.json(productos);
    });
};

const getAllAdmin = async (req, res) => {
    try {
        const productos = await productoModel.getAllRaw();
        res.json(productos);
    } catch (err) {
        console.error('Error al obtener productos (admin):', err);
        res.status(500).json({ error: 'Error al obtener productos' });
    }
};

const createProducto = async (req, res) => {
    const { nombre, descripcion, precio, marca, modelo, tipo_pieza, stock, imagen } = req.body;
    if (!nombre || precio === undefined || precio === null) {
        return res.status(400).json({ error: 'nombre y precio son requeridos' });
    }
    try {
        const id = await productoModel.create({ nombre, descripcion, precio, marca, modelo, tipo_pieza, stock, imagen });
        res.status(201).json({
            id,
            nombre,
            descripcion: descripcion || null,
            precio: Number(precio),
            marca: marca || null,
            modelo: modelo || null,
            tipo_pieza: tipo_pieza || null,
            stock: Number(stock) || 0,
            imagen: imagen || null,
        });
    } catch (err) {
        console.error('Error al crear producto:', err);
        res.status(500).json({ error: 'Error al crear producto' });
    }
};

const updateProducto = async (req, res) => {
    const id = Number(req.params.id);
    const { nombre, descripcion, precio, marca, modelo, tipo_pieza, stock, imagen } = req.body;
    if (!nombre || precio === undefined || precio === null) {
        return res.status(400).json({ error: 'nombre y precio son requeridos' });
    }
    try {
        const affected = await productoModel.update(id, { nombre, descripcion, precio, marca, modelo, tipo_pieza, stock, imagen });
        if (!affected) return res.status(404).json({ error: 'Producto no encontrado' });
        res.json({ ok: true });
    } catch (err) {
        console.error('Error al actualizar producto:', err);
        res.status(500).json({ error: 'Error al actualizar producto' });
    }
};

const deleteProducto = async (req, res) => {
    const id = Number(req.params.id);
    try {
        const affected = await productoModel.remove(id);
        if (!affected) return res.status(404).json({ error: 'Producto no encontrado' });
        res.json({ ok: true });
    } catch (err) {
        console.error('Error al eliminar producto:', err);
        res.status(500).json({ error: 'Error al eliminar producto' });
    }
};

const getProductoById = async (req, res) => {
    const id = Number(req.params.id);
    if (!id || id < 1) return res.status(400).json({ error: 'ID inválido' });
    try {
        const row = await productoModel.getById(id);
        if (!row || Number(row.activo) === 0) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }
        res.json({
            id: row.id,
            name: row.nombre,
            description: row.descripcion ?? '',
            price: Number(row.precio),
            imageUrl: row.imagen || 'https://commons.wikimedia.org/wiki/Special:FilePath/Engine_oil_filter.JPG',
            category: [row.marca, row.modelo, row.tipo_pieza].filter(Boolean).join(' · '),
            inStock: Number(row.stock) > 0,
            stock: Number(row.stock),
        });
    } catch (err) {
        console.error('Error al obtener producto:', err);
        res.status(500).json({ error: 'Error al obtener el producto' });
    }
};

const reducirStock = async (req, res) => {
    const { items } = req.body;
    if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: 'Se requiere un array de items con id y quantity' });
    }
    try {
        await productoModel.reducirStock(items);
        res.json({ ok: true });
    } catch (err) {
        console.error('Error al reducir stock:', err);
        res.status(500).json({ error: 'Error al reducir stock' });
    }
};

module.exports = {
    getProductos,
    getProductoById,
    getAllAdmin,
    createProducto,
    updateProducto,
    deleteProducto,
    reducirStock,
};
