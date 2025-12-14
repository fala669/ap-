// index.js
const express = require('express');
const { PrismaClient } = require('@prisma/client');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const prisma = new PrismaClient();
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

// Exportar prisma para usarlo en las rutas
module.exports.prisma = prisma;

// ------------------- SWAGGER SIN NPM -------------------
app.use('/api/docs', express.static(path.join(__dirname, 'swagger')));

// ------------------- IMPORTACIÓN DE MIDDLEWARE -------------------
const authenticateToken = require('./middleware/auth');

// ------------------- IMPORTACIÓN DE RUTAS -------------------
const departamentosRoutes = require('./routes/af_departamentos');
const municipiosRoutes = require('./routes/af_municipios');
const ambientesRoutes = require('./routes/af_ambientes');
const accesosRoutes = require('./routes/af_accesos');
const aplicativosRoutes = require('./routes/af_aplicativos');
const usuariosRoutes = require('./routes/af_usuarios');
const credencialesRoutes = require('./routes/af_credenciales');
const rolesRoutes = require('./routes/af_roles');
const modulosRoutes = require('./routes/af_modulos');
const serviciosRoutes = require('./routes/af_servicios');
const permisosRoutes = require('./routes/af_permisos');
const personasRoutes = require('./routes/af_personas');
const centrosRoutes = require('./routes/af_centro_formacion');
const sedesRoutes = require('./routes/af_sedes');
const areasRoutes = require('./routes/af_areas');
const programasRoutes = require('./routes/af_programas');
const cursosRoutes = require('./routes/af_cursos');
const matriculasRoutes = require('./routes/af_matriculas');

// LOGIN
const loginRoute = require('./routes/af_login');

// ------------------- USO DE RUTAS -------------------
app.use('/api/departamentos', departamentosRoutes);
app.use('/api/municipios', municipiosRoutes);
app.use('/api/ambientes', ambientesRoutes);
app.use('/api/accesos', accesosRoutes);
app.use('/api/aplicativos', aplicativosRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/credenciales', credencialesRoutes);
app.use('/api/roles', rolesRoutes);
app.use('/api/modulos', modulosRoutes);
app.use('/api/servicios', serviciosRoutes);
app.use('/api/permisos', permisosRoutes);
app.use('/api/personas', personasRoutes);
app.use('/api/centros', centrosRoutes);
app.use('/api/sedes', sedesRoutes);
app.use('/api/areas', areasRoutes);
app.use('/api/programas', programasRoutes);
app.use('/api/cursos', cursosRoutes);
app.use('/api/matriculas', matriculasRoutes);

// LOGIN
app.use('/api/login', loginRoute.router);

// ------------------- APLICAR MIDDLEWARE DE AUTENTICACIÓN A TODAS LAS RUTAS RESTANTES -------------------
// Todas las rutas definidas después de esta línea requerirán un token válido.
app.use(authenticateToken);

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('API para el proyecto Prisma iniciada.');
});

// ------------------- MANEJO DE ERRORES -------------------
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    error: 'Error interno del servidor',
    details: err.message
  });
});

// ------------------- INICIO DEL SERVIDOR -------------------
const server = app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
  console.log(`📘 Swagger: http://localhost:${port}/api/docs`);
});

// Apagado limpio
async function shutdown() {
  console.log('Cerrando servidor...');
  await prisma.$disconnect();
  server.close(() => {
    console.log('Servidor detenido.');
    process.exit(0);
  });

  setTimeout(() => process.exit(1), 5000);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

//ingresar a la documentacion http://localhost:3000/api/docs