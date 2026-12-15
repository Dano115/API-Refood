const db = require('../config/db');
const bcrypt = requier('brcryptjs');

exports.getAll = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM usuarios');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getById = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM usuarios WHERE IdUsuarios = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.create = async (req, res) => {
    try {
        const { Nombre_Usuarios, Correo_Usuarios, Contrasena_Usuarios, Foto_Usuarios, Tipo_Usuarios, Registro_Usuarios } = req.body;
        const hash = await bcrypt.hash(Contrasena_Usuarios, 10);
        const [result] = await db.query(
            'INSERT INTO usuarios (Nombre_Usuarios, Correo_Usuarios, Contrasena_Usuarios, Foto_Usuarios, Tipo_Usuarios, Registro_Usuarios) VALUES (?, ?, ?, ?, ?, ?)',
            [Nombre_Usuarios, Correo_Usuarios, hash, Foto_Usuarios ?? null, Tipo_Usuarios, Registro_Usuarios]
        );
        res.status(201).json({ IdUsuarios: result.insertId, mensaje: 'Usuario creado' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.update = async (req, res) => {
    try {
        const { Nombre_Usuarios, Correo_Usuarios, Contrasena_Usuarios, Foto_Usuarios, Tipo_Usuarios, Registro_Usuarios } = req.body;
        const hash = await bcrypt.hash(Contrasena_Usuarios, 10);
        const [result] = await db.query(
            'UPDATE usuarios SET Nombre_Usuarios = ?, Correo_Usuarios = ?, Contrasena_Usuarios = ?, Foto_Usuarios = ?, Tipo_Usuarios = ?, Registro_Usuarios = ? WHERE IdUsuarios = ?',
            [Nombre_Usuarios, Correo_Usuarios, hash, Foto_Usuarios ?? null, Tipo_Usuarios, Registro_Usuarios, req.params.id]
        );
        if (result.affectedRows === 0) return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        res.json({ mensaje: 'Usuario actualizado' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.remove = async (req, res) => {
    try {
        const [result] = await db.query('DELETE FROM usuarios WHERE IdUsuarios = ?', [req.params.id]);
        if (result.affectedRows === 0) return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        res.json({ mensaje: 'Usuario eliminado' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
