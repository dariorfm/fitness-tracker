const express = require('express');
const router = express.Router();
const db = require('../models/database');

// Ruta para mostrar todos los registros de progreso
router.get('/', (req, res) => {
    const sql = "SELECT * FROM progress ORDER BY date DESC";
    db.all(sql, [], (err, rows) => {
        if (err) {
            return res.status(500).send(err.message);
        }
        res.render('progress/list', { progress: rows });
    });
});

// Ruta para mostrar el formulario de nueva evaluación de progreso
router.get('/new', (req, res) => {
    res.render('progress/new');
});

// Ruta para crear una nueva evaluación de progreso
router.post('/new', (req, res) => {
    const { date, weight, height, body_fat, comments } = req.body;
    const measurements = JSON.stringify(req.body.measurements);
    const strength = JSON.stringify(req.body.strength);
    const endurance = JSON.stringify(req.body.endurance);
    const general_health = JSON.stringify(req.body.general_health);
    
    const sql = "INSERT INTO progress (date, weight, height, body_fat, measurements, strength, endurance, general_health, comments) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
    db.run(sql, [date, weight, height, body_fat, measurements, strength, endurance, general_health, comments], function(err) {
        if (err) {
            return res.status(500).send(err.message);
        }
        res.redirect('/progress');
    });
});

// Ruta para editar un registro de progreso
router.get('/edit/:id', (req, res) => {
    const sql = "SELECT * FROM progress WHERE id = ?";
    db.get(sql, [req.params.id], (err, row) => {
        if (err) {
            return res.status(500).send(err.message);
        }
        if (!row) {
            return res.status(404).send('Evaluación de progreso no encontrada');
        }
        res.render('progress/edit', { progress: row });
    });
});

module.exports = router;