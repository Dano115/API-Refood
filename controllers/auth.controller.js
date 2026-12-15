const db = require('../config/db');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

exports.login = async (req, res) => {
    try {
        const { Correo_Usuarios, Contrasena_Usuarios } = req.body;
        const [rows] = await db.query('SELECT * FROM usuarios WHERE Correo_Usuarios = ?', [Correo_Usuarios]);

        if (rows.length === 0) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }

        const usuario = rows[0];

        const passwordValida = usuario.Contrasena_Usuarios.startsWith('$2')
            ? await bcrypt.compare(Contrasena_Usuarios, usuario.Contrasena_Usuarios)
            : Contrasena_Usuarios === usuario.Contrasena_Usuarios;

        if (!passwordValida) {
            return res.status(401).json({ error: 'Contraseña incorrecta' });
        }

        const token = jwt.sign(
            { id: usuario.IdUsuarios, correo: usuario.Correo_Usuarios, tipo: usuario.Tipo_Usuarios },
            process.env.JWT_SECRET,
            { expiresIn: '2h' }
        );

        res.json({
            mensaje: 'Login correcto',
            token
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
