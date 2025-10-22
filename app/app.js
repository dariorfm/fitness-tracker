const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const path = require('path');
const db = require('./models/database');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuración de la sesión
app.use(session({
    secret: 'tu_secreto_para_fitness_app',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // Cambia a true si usas HTTPS
}));

// Configuración del middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Configuración del motor de plantillas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Rutas básicas
app.get('/', (req, res) => {
    res.render('index');
});

// Rutas para entrenamientos
app.use('/workouts', require('./routes/workouts'));

// Rutas para nutrición
app.use('/nutrition', require('./routes/nutrition'));

// Rutas para progreso
app.use('/progress', require('./routes/progress'));

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log(`Directorio de vistas: ${path.join(__dirname, 'views')}`);
    console.log(`Directorio público: ${path.join(__dirname, 'public')}`);
});