const db = require('../config/db');

exports.getAll = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM pedidos');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getById = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM pedidos WHERE IdPedido = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ mensaje: 'Pedido no encontrado' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.create = async (req, res) => {
    try {
        const { Fecha_Pedido, Estado_Pedido, Numero_Objetos_Pedido, Total_Pedido, IdUsuarios, IdPlato } = req.body;
        const [result] = await db.query(
            'INSERT INTO pedidos (Fecha_Pedido, Estado_Pedido, Numero_Objetos_Pedido, Total_Pedido, IdUsuarios, IdPlato) VALUES (?, ?, ?, ?, ?, ?)',
            [Fecha_Pedido, Estado_Pedido, Numero_Objetos_Pedido, Total_Pedido, IdUsuarios, IdPlato]
        );
        res.status(201).json({ IdPedido: result.insertId, mensaje: 'Pedido creado' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.update = async (req, res) => {
    try {
        const { Fecha_Pedido, Estado_Pedido, Numero_Objetos_Pedido, Total_Pedido, IdUsuarios, IdPlato } = req.body;
        const [result] = await db.query(
            'UPDATE pedidos SET Fecha_Pedido = ?, Estado_Pedido = ?, Numero_Objetos_Pedido = ?, Total_Pedido = ?, IdUsuarios = ?, IdPlato = ? WHERE IdPedido = ?',
            [Fecha_Pedido, Estado_Pedido, Numero_Objetos_Pedido, Total_Pedido, IdUsuarios, IdPlato, req.params.id]
        );
        if (result.affectedRows === 0) return res.status(404).json({ mensaje: 'Pedido no encontrado' });
        res.json({ mensaje: 'Pedido actualizado' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.remove = async (req, res) => {
    try {
        const [result] = await db.query('DELETE FROM pedidos WHERE IdPedido = ?', [req.params.id]);
        if (result.affectedRows === 0) return res.status(404).json({ mensaje: 'Pedido no encontrado' });
        res.json({ mensaje: 'Pedido eliminado' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
