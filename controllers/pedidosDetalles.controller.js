const db = require('../config/db');

exports.getAll = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM pedidos_detalles');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getById = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM pedidos_detalles WHERE IdDetalle = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ mensaje: 'Detalle no encontrado' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.create = async (req, res) => {
    try {
        const { Cantidad_Pedido, IdPedido } = req.body;
        const [result] = await db.query(
            'INSERT INTO pedidos_detalles (Cantidad_Pedido, IdPedido) VALUES (?, ?)',
            [Cantidad_Pedido, IdPedido]
        );
        res.status(201).json({ IdDetalle: result.insertId, mensaje: 'Detalle creado' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.update = async (req, res) => {
    try {
        const { Cantidad_Pedido, IdPedido } = req.body;
        const [result] = await db.query(
            'UPDATE pedidos_detalles SET Cantidad_Pedido = ?, IdPedido = ? WHERE IdDetalle = ?',
            [Cantidad_Pedido, IdPedido, req.params.id]
        );
        if (result.affectedRows === 0) return res.status(404).json({ mensaje: 'Detalle no encontrado' });
        res.json({ mensaje: 'Detalle actualizado' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.remove = async (req, res) => {
    try {
        const [result] = await db.query('DELETE FROM pedidos_detalles WHERE IdDetalle = ?', [req.params.id]);
        if (result.affectedRows === 0) return res.status(404).json({ mensaje: 'Detalle no encontrado' });
        res.json({ mensaje: 'Detalle eliminado' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
