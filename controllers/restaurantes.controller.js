const db = require('../config/db');

exports.getAll = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM restaurantes');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getById = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM restaurantes WHERE IdRestaurantes = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ mensaje: 'Restaurante no encontrado' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.create = async (req, res) => {
    try {
        const {
            Nombre_Restaurante, Tipo_Restaurante, Precio_Min_Restaurante,
            Precio_Max_Restaurante, Disponibilidad_Restaurante, Caracteristica_Restaurante,
            Direccion_Restaurante, Foto_Restaurante, Reservar_Restaurante,
            Disponible_Plato_Llevar, IdUsuarios
        } = req.body;

        const [result] = await db.query(
            `INSERT INTO restaurantes (
                Nombre_Restaurante, Tipo_Restaurante, Precio_Min_Restaurante,
                Precio_Max_Restaurante, Disponibilidad_Restaurante, Caracteristica_Restaurante,
                Direccion_Restaurante, Foto_Restaurante, Reservar_Restaurante,
                Disponible_Plato_Llevar, IdUsuarios
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                Nombre_Restaurante, Tipo_Restaurante, Precio_Min_Restaurante,
                Precio_Max_Restaurante, Disponibilidad_Restaurante, Caracteristica_Restaurante ?? null,
                Direccion_Restaurante, Foto_Restaurante, Reservar_Restaurante,
                Disponible_Plato_Llevar, IdUsuarios ?? null
            ]
        );
        res.status(201).json({ IdRestaurantes: result.insertId, mensaje: 'Restaurante creado' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.update = async (req, res) => {
    try {
        const {
            Nombre_Restaurante, Tipo_Restaurante, Precio_Min_Restaurante,
            Precio_Max_Restaurante, Disponibilidad_Restaurante, Caracteristica_Restaurante,
            Direccion_Restaurante, Foto_Restaurante, Reservar_Restaurante,
            Disponible_Plato_Llevar, IdUsuarios
        } = req.body;

        const [result] = await db.query(
            `UPDATE restaurantes SET
                Nombre_Restaurante = ?, Tipo_Restaurante = ?, Precio_Min_Restaurante = ?,
                Precio_Max_Restaurante = ?, Disponibilidad_Restaurante = ?, Caracteristica_Restaurante = ?,
                Direccion_Restaurante = ?, Foto_Restaurante = ?, Reservar_Restaurante = ?,
                Disponible_Plato_Llevar = ?, IdUsuarios = ?
            WHERE IdRestaurantes = ?`,
            [
                Nombre_Restaurante, Tipo_Restaurante, Precio_Min_Restaurante,
                Precio_Max_Restaurante, Disponibilidad_Restaurante, Caracteristica_Restaurante ?? null,
                Direccion_Restaurante, Foto_Restaurante, Reservar_Restaurante,
                Disponible_Plato_Llevar, IdUsuarios ?? null, req.params.id
            ]
        );
        if (result.affectedRows === 0) return res.status(404).json({ mensaje: 'Restaurante no encontrado' });
        res.json({ mensaje: 'Restaurante actualizado' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.remove = async (req, res) => {
    try {
        const [result] = await db.query('DELETE FROM restaurantes WHERE IdRestaurantes = ?', [req.params.id]);
        if (result.affectedRows === 0) return res.status(404).json({ mensaje: 'Restaurante no encontrado' });
        res.json({ mensaje: 'Restaurante eliminado' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
