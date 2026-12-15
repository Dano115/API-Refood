const passport = require('passport');
const GitHubStrategy = require('passport-github2').Strategy;
const db = require('./db');

passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: "http://localhost:3000/auth/github/callback"
},
async (accessToken, refreshToken, profile, done) => {
    try {
        const correo = profile.emails?.[0]?.value || `${profile.username}@github.com`;
        const nombre = profile.displayName || profile.username;

        // Buscar si el usuario ya existe en la tabla 'usuarios'
        const [rows] = await db.query('SELECT * FROM usuarios WHERE Correo_Usuarios = ?', [correo]);

        if (rows.length > 0) {
            return done(null, rows[0]);
        }

        // Si no existe, lo registramos automáticamente en MySQL
        const fechaHoy = new Date().toISOString().split('T')[0];
        const [result] = await db.query(
            'INSERT INTO usuarios (Nombre_Usuarios, Correo_Usuarios, Contrasena_Usuarios, Foto_Usuarios, Tipo_Usuarios, Registro_Usuarios) VALUES (?, ?, ?, ?, ?, ?)',
            [nombre, correo, 'OAUTH_GITHUB', profile.photos?.[0]?.value || null, 'Usuario', fechaHoy]
        );

        const nuevoUsuario = { IdUsuarios: result.insertId, Correo_Usuarios: correo, Tipo_Usuarios: 'Usuario' };
        return done(null, nuevoUsuario);
    } catch (err) {
        return done(err, null);
    }
}));

module.exports = passport;
