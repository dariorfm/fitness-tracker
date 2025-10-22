const express = require('express');
const router = express.Router();
const db = require('../models/database');

// Ruta para mostrar todos los entrenamientos
router.get('/', (req, res) => {
    const sql = "SELECT * FROM workouts ORDER BY date DESC";
    db.all(sql, [], (err, rows) => {
        if (err) {
            return res.status(500).send(err.message);
        }
        res.render('workouts/list', { workouts: rows });
    });
});

// Ruta para mostrar el formulario de nuevo entrenamiento
router.get('/new', (req, res) => {
    res.render('workouts/new');
});

// Ruta para crear un nuevo entrenamiento
router.post('/new', (req, res) => {
    const { date, type, duration, comments } = req.body;
    const exercises = JSON.stringify(req.body.exercises);
    
    const sql = "INSERT INTO workouts (date, type, duration, exercises, comments) VALUES (?, ?, ?, ?, ?)";
    db.run(sql, [date, type, duration, exercises, comments], function(err) {
        if (err) {
            return res.status(500).send(err.message);
        }
        res.redirect('/workouts');
    });
});

// Ruta para editar un entrenamiento
router.get('/edit/:id', (req, res) => {
    const sql = "SELECT * FROM workouts WHERE id = ?";
    db.get(sql, [req.params.id], (err, row) => {
        if (err) {
            return res.status(500).send(err.message);
        }
        if (!row) {
            return res.status(404).send('Entrenamiento no encontrado');
        }
        res.render('workouts/edit', { workout: row });
    });
});

module.exports = router;