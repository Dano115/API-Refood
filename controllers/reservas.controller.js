const db = require('../config/db');

exports.getAll = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM reservas');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getById = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM reservas WHERE IdReserva = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ mensaje: 'Reserva no encontrada' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.create = async (req, res) => {
    try {
        const { Fecha_Reserva, Numero_Personas, Estado_Reserva, IdUsuarios, IdRestaurantes } = req.body;
        const [result] = await db.query(
            'INSERT INTO reservas (Fecha_Reserva, Numero_Personas, Estado_Reserva, IdUsuarios, IdRestaurantes) VALUES (?, ?, ?, ?, ?)',
            [Fecha_Reserva, Numero_Personas, Estado_Reserva || 'Pendiente', IdUsuarios, IdRestaurantes]
        );
        res.status(201).json({ IdReserva: result.insertId, mensaje: 'Reserva creada' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.update = async (req, res) => {
    try {
        const { Fecha_Reserva, Numero_Personas, Estado_Reserva, IdUsuarios, IdRestaurantes } = req.body;
        const [result] = await db.query(
            'UPDATE reservas SET Fecha_Reserva = ?, Numero_Personas = ?, Estado_Reserva = ?, IdUsuarios = ?, IdRestaurantes = ? WHERE IdReserva = ?',
            [Fecha_Reserva, Numero_Personas, Estado_Reserva, IdUsuarios, IdRestaurantes, req.params.id]
        );
        if (result.affectedRows === 0) return res.status(404).json({ mensaje: 'Reserva no encontrada' });
        res.json({ mensaje: 'Reserva actualizada' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.remove = async (req, res) => {
    try {
        const [result] = await db.query('DELETE FROM reservas WHERE IdReserva = ?', [req.params.id]);
        if (result.affectedRows === 0) return res.status(404).json({ mensaje: 'Reserva no encontrada' });
        res.json({ mensaje: 'Reserva eliminada' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
