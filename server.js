const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); // Permite recibir JSON desde Postman o PHP

// Importar rutas por tabla
app.use('/api/pedidos', require('./routes/pedidos.routes'));
app.use('/api/pedidos-detalles', require('./routes/pedidosDetalles.routes'));
app.use('/api/platos', require('./routes/platos.routes'));
app.use('/api/reservas', require('./routes/reservas.routes'));
app.use('/api/restaurantes', require('./routes/restaurantes.routes'));
app.use('/api/usuarios', require('./routes/usuarios.routes'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`API corriendo en http://localhost:${PORT}`);
});
