const db = require('../config/db');

const fallbackProducts = [
    {
        id: 1,
        name: 'Filtro de aceite',
        description: 'Filtro compatible para mantenimiento preventivo.',
        price: 180,
        imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Engine_oil_filter.JPG',
        category: 'Motor',
        inStock: true,
    },
    {
        id: 2,
        name: 'Balatas delanteras',
        description: 'Juego de balatas para eje delantero.',
        price: 720,
        imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Brake_pad.jpg',
        category: 'Frenos',
        inStock: true,
    },
    {
        id: 3,
        name: 'Bujía iridium',
        description: 'Bujía de alto rendimiento para motor a gasolina.',
        price: 145,
        imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sparkplug.jpg',
        category: 'Encendido',
        inStock: false,
    },
];

const defaultImageUrl = 'https://commons.wikimedia.org/wiki/Special:FilePath/Engine_oil_filter.JPG';

const mapRowToProduct = (row) => ({
    id: row.id,
    name: row.nombre,
    description: row.descripcion ?? '',
    price: Number(row.precio),
    imageUrl: row.imagen || defaultImageUrl,
    category: [row.marca, row.modelo, row.tipo_pieza].filter(Boolean).join(' · '),
    inStock: Number(row.stock) > 0,
    stock: Number(row.stock),
});

const getAll = (callback) => {
    db.query('SELECT * FROM productos WHERE activo = 1', (err, results) => {
        if (err) {
            console.error('Error al obtener productos desde MySQL. Usando productos locales:', err.message);
            callback(null, fallbackProducts);
            return;
        }
        callback(null, results.map(mapRowToProduct));
    });
};

const getAllRaw = () =>
    new Promise((resolve, reject) => {
        db.query('SELECT * FROM productos WHERE activo = 1 ORDER BY id ASC', (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });

const getById = (id) =>
    new Promise((resolve, reject) => {
        db.query('SELECT * FROM productos WHERE id = ?', [id], (err, results) => {
            if (err) return reject(err);
            resolve(results[0] ?? null);
        });
    });

const create = ({ nombre, descripcion, precio, marca, modelo, tipo_pieza, stock, imagen }) =>
    new Promise((resolve, reject) => {
        db.query(
            'INSERT INTO productos (nombre, descripcion, precio, marca, modelo, tipo_pieza, stock, imagen) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [nombre, descripcion || null, precio, marca || null, modelo || null, tipo_pieza || null, Number(stock) || 0, imagen || null],
            (err, result) => {
                if (err) return reject(err);
                resolve(result.insertId);
            }
        );
    });

const update = (id, { nombre, descripcion, precio, marca, modelo, tipo_pieza, stock, imagen }) =>
    new Promise((resolve, reject) => {
        db.query(
            'UPDATE productos SET nombre = ?, descripcion = ?, precio = ?, marca = ?, modelo = ?, tipo_pieza = ?, stock = ?, imagen = ? WHERE id = ?',
            [nombre, descripcion || null, precio, marca || null, modelo || null, tipo_pieza || null, Number(stock) ?? 0, imagen || null, id],
            (err, result) => {
                if (err) return reject(err);
                resolve(result.affectedRows);
            }
        );
    });

const remove = (id) =>
    new Promise((resolve, reject) => {
        db.query(
            'UPDATE productos SET activo = 0, deleted_at = NOW() WHERE id = ? AND activo = 1',
            [id],
            (err, result) => {
                if (err) return reject(err);
                resolve(result.affectedRows);
            }
        );
    });

const reducirStock = (items) =>
    new Promise((resolve, reject) => {
        if (!items || items.length === 0) return resolve();

        const queries = items.map(({ id, quantity }) =>
            new Promise((res, rej) => {
                db.query(
                    'UPDATE productos SET stock = GREATEST(0, stock - ?) WHERE id = ?',
                    [Number(quantity) || 1, id],
                    (err) => (err ? rej(err) : res())
                );
            })
        );

        Promise.all(queries).then(() => resolve()).catch(reject);
    });

module.exports = {
    getAll,
    getAllRaw,
    getById,
    create,
    update,
    remove,
    reducirStock,
};
