const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const path = require('path');
const db = require('./models/database');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuración de la sesión
app.use(session({
    secret: process.env.SESSION_SECRET || 'tu_secreto_para_fitness_app',
    resave: false,
    saveUninitialized: true,
    cookie: { 
        secure: process.env.NODE_ENV === 'production' ? true : false,
        maxAge: 24 * 60 * 60 * 1000 // 24 horas
    }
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
    // Obtener conteos básicos para el dashboard
    const sqlWorkouts = "SELECT COUNT(*) as count FROM workouts";
    const sqlNutrition = "SELECT COUNT(*) as count FROM nutrition";
    const sqlProgress = "SELECT COUNT(*) as count FROM progress";
    
    db.get(sqlWorkouts, [], (err, workoutsCount) => {
        if (err) {
            console.error(err.message);
            return res.status(500).send('Error al obtener datos');
        }
        
        db.get(sqlNutrition, [], (err, nutritionCount) => {
            if (err) {
                console.error(err.message);
                return res.status(500).send('Error al obtener datos');
            }
            
            db.get(sqlProgress, [], (err, progressCount) => {
                if (err) {
                    console.error(err.message);
                    return res.status(500).send('Error al obtener datos');
                }
                
                res.render('index', {
                    stats: {
                        workouts: workoutsCount.count,
                        nutrition: nutritionCount.count,
                        progress: progressCount.count
                    }
                });
            });
        });
    });
});

// Rutas para entrenamientos
app.use('/workouts', require('./routes/workouts'));

// Rutas para nutrición
app.use('/nutrition', require('./routes/nutrition'));

// Rutas para progreso
app.use('/progress', require('./routes/progress'));

// Ruta para favicon (para evitar errores 404)
app.get('/favicon.ico', (req, res) => {
    res.status(204); // Sin contenido
});

// Iniciar el servidor
const server = app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log(`Modo: ${process.env.NODE_ENV || 'development'}`);
    console.log(`Directorio de vistas: ${path.join(__dirname, 'views')}`);
    console.log(`Directorio público: ${path.join(__dirname, 'public')}`);
});

// Manejar cierre del servidor
process.on('SIGINT', () => {
    console.log('Cerrando la base de datos...');
    db.close((err) => {
        if (err) {
            console.error(err.message);
        } else {
            console.log('Conexión a la base de datos cerrada.');
        }
        process.exit(0);
    });
});

module.exports = server;