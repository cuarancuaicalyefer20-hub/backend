const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');  // ← Nuevo: Para evitar errores CORS en frontend (instala: npm i cors)
const dotenv = require('dotenv');

// Cargar variables de entorno
dotenv.config();

const app = express();

// Middleware
app.use(cors());  // ← Nuevo: Permite requests desde http://localhost:3000 (frontend)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Conexión a MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/turismo')
.then(() => {
  console.log('Conectado exitosamente a MongoDB');
})
.catch(err => {
  console.error('Error al conectar a MongoDB:', err);
  process.exit(1);
});

// ← NUEVO: Importar y montar rutas de auth en /api (para que /api/login funcione como en tu frontend)
const authRoutes = require('./routes/auth');
app.use('/api', authRoutes);  // Monta auth directamente en /api → /api/register y /api/login

// Tu montaje original de products
const productRoutes = require('./routes/products');
app.use('/api/products', productRoutes);

// Ruta de prueba básica
app.get('/', (req, res) => {
  res.json({ message: 'API de Turismo funcionando! Prueba /api/products' });
});

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada' });
});

// Manejo de errores generales
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Algo salió mal en el servidor' });
});

// Puerto y arranque
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});