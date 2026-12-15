const db = require('../config/db');

exports.getAll = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM platos');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getById = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM platos WHERE IdPlato = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ mensaje: 'Plato no encontrado' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.create = async (req, res) => {
    try {
        const { Nombre_Plato, Descripcion_Plato, Precio_Plato, Disponible_Plato, Imagen_Plato, IdRestaurantes } = req.body;
        const [result] = await db.query(
            'INSERT INTO platos (Nombre_Plato, Descripcion_Plato, Precio_Plato, Disponible_Plato, Imagen_Plato, IdRestaurantes) VALUES (?, ?, ?, ?, ?, ?)',
            [Nombre_Plato, Descripcion_Plato ?? null, Precio_Plato, Disponible_Plato, Imagen_Plato, IdRestaurantes ?? null]
        );
        res.status(201).json({ IdPlato: result.insertId, mensaje: 'Plato creado' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.update = async (req, res) => {
    try {
        const { Nombre_Plato, Descripcion_Plato, Precio_Plato, Disponible_Plato, Imagen_Plato, IdRestaurantes } = req.body;
        const [result] = await db.query(
            'UPDATE platos SET Nombre_Plato = ?, Descripcion_Plato = ?, Precio_Plato = ?, Disponible_Plato = ?, Imagen_Plato = ?, IdRestaurantes = ? WHERE IdPlato = ?',
            [Nombre_Plato, Descripcion_Plato ?? null, Precio_Plato, Disponible_Plato, Imagen_Plato, IdRestaurantes ?? null, req.params.id]
        );
        if (result.affectedRows === 0) return res.status(404).json({ mensaje: 'Plato no encontrado' });
        res.json({ mensaje: 'Plato actualizado' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.remove = async (req, res) => {
    try {
        const [result] = await db.query('DELETE FROM platos WHERE IdPlato = ?', [req.params.id]);
        if (result.affectedRows === 0) return res.status(404).json({ mensaje: 'Plato no encontrado' });
        res.json({ mensaje: 'Plato eliminado' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
