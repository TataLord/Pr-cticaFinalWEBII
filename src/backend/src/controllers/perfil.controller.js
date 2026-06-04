const usuarioModel = require('../models/usuario.model');
const direccionModel = require('../models/direccion.model');
const db = require('../config/db');

const dbQuery = (sql, params = []) =>
    new Promise((resolve, reject) => {
        db.query(sql, params, (err, result) => (err ? reject(err) : resolve(result)));
    });

const sanitizeUser = (u) => ({
    id: u.id,
    nombre: u.nombre,
    apellido: u.apellido,
    correo: u.correo,
    telefono: u.telefono ?? null,
    rol: u.rol,
    creado_en: u.creado_en,
});

const getMe = async (req, res) => {
    try {
        const user = await usuarioModel.findById(req.user.sub);
        if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
        res.json(sanitizeUser(user));
    } catch {
        res.status(500).json({ error: 'Error del servidor' });
    }
};

const updateMe = async (req, res) => {
    const { nombre, apellido, telefono } = req.body;
    if (!nombre?.trim() || !apellido?.trim()) {
        return res.status(400).json({ error: 'Nombre y apellido son obligatorios.' });
    }
    try {
        await usuarioModel.update(req.user.sub, {
            nombre: nombre.trim(),
            apellido: apellido.trim(),
            telefono: telefono?.trim() || null,
        });
        const user = await usuarioModel.findById(req.user.sub);
        res.json({ ok: true, user: sanitizeUser(user) });
    } catch {
        res.status(500).json({ error: 'Error al actualizar perfil.' });
    }
};

const getDirecciones = async (req, res) => {
    try {
        const dirs = await direccionModel.getByUsuario(req.user.sub);
        res.json(dirs);
    } catch {
        res.status(500).json({ error: 'Error al obtener direcciones.' });
    }
};

const addDireccion = async (req, res) => {
    const { alias, calle, numero_ext, numero_int, colonia, ciudad, estado, codigo_postal, referencias, es_principal } = req.body;
    if (!calle?.trim() || !numero_ext?.trim() || !colonia?.trim() || !ciudad?.trim() || !estado?.trim() || !codigo_postal?.trim()) {
        return res.status(400).json({ error: 'Faltan campos obligatorios.' });
    }
    try {
        const newId = await direccionModel.create({
            usuario_id: req.user.sub,
            alias: alias?.trim() || 'Casa',
            calle: calle.trim(),
            numero_ext: numero_ext.trim(),
            numero_int: numero_int?.trim() || null,
            colonia: colonia.trim(),
            ciudad: ciudad.trim(),
            estado: estado.trim(),
            codigo_postal: codigo_postal.trim(),
            referencias: referencias?.trim() || null,
            es_principal: !!es_principal,
        });
        const dirs = await direccionModel.getByUsuario(req.user.sub);
        res.status(201).json(dirs.find((d) => d.id === newId) ?? { id: newId });
    } catch {
        res.status(500).json({ error: 'Error al guardar la dirección.' });
    }
};

const updateDireccion = async (req, res) => {
    const id = Number(req.params.id);
    const { alias, calle, numero_ext, numero_int, colonia, ciudad, estado, codigo_postal, referencias, es_principal } = req.body;
    if (!calle?.trim() || !numero_ext?.trim() || !colonia?.trim() || !ciudad?.trim() || !estado?.trim() || !codigo_postal?.trim()) {
        return res.status(400).json({ error: 'Faltan campos obligatorios.' });
    }
    try {
        const affected = await direccionModel.update(id, req.user.sub, {
            alias: alias?.trim() || 'Casa',
            calle: calle.trim(),
            numero_ext: numero_ext.trim(),
            numero_int: numero_int?.trim() || null,
            colonia: colonia.trim(),
            ciudad: ciudad.trim(),
            estado: estado.trim(),
            codigo_postal: codigo_postal.trim(),
            referencias: referencias?.trim() || null,
            es_principal: !!es_principal,
        });
        if (!affected) return res.status(404).json({ error: 'Dirección no encontrada.' });
        const dirs = await direccionModel.getByUsuario(req.user.sub);
        res.json(dirs.find((d) => d.id === id) ?? { ok: true });
    } catch {
        res.status(500).json({ error: 'Error al actualizar la dirección.' });
    }
};

const deleteDireccion = async (req, res) => {
    const id = Number(req.params.id);
    try {
        const affected = await direccionModel.remove(id, req.user.sub);
        if (!affected) return res.status(404).json({ error: 'Dirección no encontrada.' });
        res.json({ ok: true });
    } catch {
        res.status(500).json({ error: 'Error al eliminar la dirección.' });
    }
};

const setPrincipal = async (req, res) => {
    const id = Number(req.params.id);
    try {
        const affected = await direccionModel.setPrincipal(id, req.user.sub);
        if (!affected) return res.status(404).json({ error: 'Dirección no encontrada.' });
        res.json({ ok: true });
    } catch {
        res.status(500).json({ error: 'Error al establecer como principal.' });
    }
};

const deleteAccount = async (req, res) => {
    const userId = req.user.sub;
    try {
        await dbQuery(
            'DELETE dp FROM detalle_pedido dp INNER JOIN pedidos p ON dp.pedido_id = p.id WHERE p.usuario_id = ?',
            [userId]
        );
        await dbQuery('DELETE FROM pedidos WHERE usuario_id = ?', [userId]);
        await dbQuery('DELETE FROM direcciones WHERE usuario_id = ?', [userId]);
        await usuarioModel.deleteById(userId);
        res.json({ ok: true });
    } catch (err) {
        console.error('Error al eliminar cuenta:', err);
        res.status(500).json({ error: 'Error al eliminar la cuenta.' });
    }
};

module.exports = { getMe, updateMe, getDirecciones, addDireccion, updateDireccion, deleteDireccion, setPrincipal, deleteAccount };
