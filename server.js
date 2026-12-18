const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();
const cookieParser = require('cookie-parser');



const passport = require('./config/passport');
const verificarToken = require('./middlewares/auth.middleware');

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.use(passport.initialize());

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: { error: 'Demasiadas peticiones desde esta IP, inténtalo más tarde.' }
});
app.use('/api/', limiter);

app.use('/auth', require('./routes/auth.routes'));

app.use('/api/pedidos', verificarToken, require('./routes/pedidos.routes'));
app.use('/api/pedidos-detalles', verificarToken, require('./routes/pedidosDetalles.routes'));
app.use('/api/platos', verificarToken, require('./routes/platos.routes'));
app.use('/api/reservas', verificarToken, require('./routes/reservas.routes'));
app.use('/api/restaurantes', verificarToken, require('./routes/restaurantes.routes'));
app.use('/api/usuarios', verificarToken, require('./routes/usuarios.routes'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`API segura corriendo en http://localhost:${PORT}`);
});
