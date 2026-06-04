const db = require('../config/db');

const getByUsuario = (usuario_id) =>
    new Promise((resolve, reject) => {
        db.query(
            'SELECT * FROM direcciones WHERE usuario_id = ? ORDER BY es_principal DESC, id ASC',
            [usuario_id],
            (err, rows) => {
                if (err) return reject(err);
                resolve(rows);
            }
        );
    });

const create = ({ usuario_id, alias, calle, numero_ext, numero_int, colonia, ciudad, estado, codigo_postal, referencias, es_principal }) =>
    new Promise((resolve, reject) => {
        const doInsert = () =>
            db.query(
                'INSERT INTO direcciones (usuario_id, alias, calle, numero_ext, numero_int, colonia, ciudad, estado, codigo_postal, referencias, es_principal) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
                [usuario_id, alias || 'Casa', calle, numero_ext, numero_int || null, colonia, ciudad, estado, codigo_postal, referencias || null, es_principal ? 1 : 0],
                (err, result) => {
                    if (err) return reject(err);
                    resolve(result.insertId);
                }
            );

        if (es_principal) {
            db.query('UPDATE direcciones SET es_principal = 0 WHERE usuario_id = ?', [usuario_id], (err) => {
                if (err) return reject(err);
                doInsert();
            });
        } else {
            doInsert();
        }
    });

const update = (id, usuario_id, { alias, calle, numero_ext, numero_int, colonia, ciudad, estado, codigo_postal, referencias, es_principal }) =>
    new Promise((resolve, reject) => {
        const doUpdate = () =>
            db.query(
                'UPDATE direcciones SET alias=?, calle=?, numero_ext=?, numero_int=?, colonia=?, ciudad=?, estado=?, codigo_postal=?, referencias=?, es_principal=? WHERE id=? AND usuario_id=?',
                [alias || 'Casa', calle, numero_ext, numero_int || null, colonia, ciudad, estado, codigo_postal, referencias || null, es_principal ? 1 : 0, id, usuario_id],
                (err, result) => {
                    if (err) return reject(err);
                    resolve(result.affectedRows);
                }
            );

        if (es_principal) {
            db.query('UPDATE direcciones SET es_principal = 0 WHERE usuario_id = ?', [usuario_id], (err) => {
                if (err) return reject(err);
                doUpdate();
            });
        } else {
            doUpdate();
        }
    });

const remove = (id, usuario_id) =>
    new Promise((resolve, reject) => {
        db.query(
            'DELETE FROM direcciones WHERE id = ? AND usuario_id = ?',
            [id, usuario_id],
            (err, result) => {
                if (err) return reject(err);
                resolve(result.affectedRows);
            }
        );
    });

const setPrincipal = (id, usuario_id) =>
    new Promise((resolve, reject) => {
        db.query('UPDATE direcciones SET es_principal = 0 WHERE usuario_id = ?', [usuario_id], (err) => {
            if (err) return reject(err);
            db.query(
                'UPDATE direcciones SET es_principal = 1 WHERE id = ? AND usuario_id = ?',
                [id, usuario_id],
                (err2, result) => {
                    if (err2) return reject(err2);
                    resolve(result.affectedRows);
                }
            );
        });
    });

module.exports = { getByUsuario, create, update, remove, setPrincipal };
