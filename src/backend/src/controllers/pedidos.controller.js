const db = require('../config/db');

const dbQuery = (sql, params = []) =>
    new Promise((resolve, reject) => {
        db.query(sql, params, (err, result) => (err ? reject(err) : resolve(result)));
    });

const groupByPedido = (rows) => {
    const map = new Map();
    for (const row of rows) {
        if (!map.has(row.pedido_id)) {
            map.set(row.pedido_id, {
                id: row.pedido_id,
                total: row.total,
                fecha: row.fecha,
                items: [],
            });
        }
        if (row.producto_id != null) {
            map.get(row.pedido_id).items.push({
                producto_id: row.producto_id,
                cantidad: row.cantidad,
                precio_unitario: row.precio_unitario,
                nombre: row.nombre,
                imagen: row.imagen,
                descripcion: row.descripcion,
                marca: row.marca,
                modelo: row.modelo,
                tipo_pieza: row.tipo_pieza,
            });
        }
    }
    return [...map.values()];
};

const getMisPedidos = async (req, res) => {
    try {
        const rows = await dbQuery(
            `SELECT
                p.id          AS pedido_id,
                p.total,
                p.fecha,
                dp.producto_id,
                dp.cantidad,
                dp.precio_unitario,
                pr.nombre,
                pr.imagen,
                pr.descripcion,
                pr.marca,
                pr.modelo,
                pr.tipo_pieza
            FROM pedidos p
            LEFT JOIN detalle_pedido dp ON dp.pedido_id = p.id
            LEFT JOIN productos pr ON pr.id = dp.producto_id
            WHERE p.usuario_id = ?
            ORDER BY p.fecha DESC, dp.id ASC`,
            [req.user.sub]
        );
        res.json(groupByPedido(rows));
    } catch (err) {
        console.error('Error al obtener pedidos:', err);
        res.status(500).json({ error: 'Error al obtener el historial de pedidos.' });
    }
};

const crearPedido = async (req, res) => {
    const { total, items } = req.body;

    if (!total || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: 'total e items son requeridos.' });
    }

    try {
        const result = await dbQuery(
            'INSERT INTO pedidos (usuario_id, total) VALUES (?, ?)',
            [req.user.sub, Number(total)]
        );
        const pedidoId = result.insertId;

        await Promise.all(
            items.map(({ producto_id, cantidad, precio_unitario }) =>
                dbQuery(
                    'INSERT INTO detalle_pedido (pedido_id, producto_id, cantidad, precio_unitario) VALUES (?, ?, ?, ?)',
                    [pedidoId, producto_id, Number(cantidad) || 1, Number(precio_unitario)]
                )
            )
        );

        res.status(201).json({ ok: true, id: pedidoId });
    } catch (err) {
        console.error('Error al crear pedido:', err);
        res.status(500).json({ error: 'Error al registrar el pedido.' });
    }
};

module.exports = { getMisPedidos, crearPedido };
