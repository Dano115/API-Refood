const express = require('express');
const router = express.Router();
const passport = require('passport');
const jwt = require('jsonwebtoken');
const authCtrl = require('../controllers/auth.controller');

// Login tradicional -> devuelve JWT
router.post('/login', authCtrl.login);

// Iniciar flujo OAuth con GitHub
router.get('/github', passport.authenticate('github', { scope: ['user:email'], session: false }));

// Callback de GitHub -> genera y devuelve nuestro JWT para usar en la API
router.get('/github/callback',
    passport.authenticate('github', { failureRedirect: '/auth/error', session: false }),
    (req, res) => {
        const token = jwt.sign(
            { id: req.user.IdUsuarios, correo: req.user.Correo_Usuarios, tipo: req.user.Tipo_Usuarios },
            process.env.JWT_SECRET,
            { expiresIn: '2h' }
        );
        res.json({
            mensaje: 'Autenticado con GitHub correctamente',
            usuario: req.user.Correo_Usuarios,
            token
        });
    }
);

router.get('/error', (req, res) => res.status(401).json({ error: 'Fallo al autenticar con GitHub' }));

module.exports = router;
