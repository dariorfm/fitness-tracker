const express = require('express');
const router = express.Router();
const db = require('../models/database');

// Ruta para mostrar todos los registros de nutrición
router.get('/', (req, res) => {
    const sql = "SELECT * FROM nutrition ORDER BY date DESC";
    db.all(sql, [], (err, rows) => {
        if (err) {
            return res.status(500).send(err.message);
        }
        res.render('nutrition/list', { nutrition: rows });
    });
});

// Ruta para mostrar el formulario de nuevo registro de nutrición
router.get('/new', (req, res) => {
    res.render('nutrition/new');
});

// Ruta para crear un nuevo registro de nutrición
router.post('/new', (req, res) => {
    const { date, water, other_drinks, comments } = req.body;
    const breakfast = JSON.stringify(req.body.breakfast);
    const lunch = JSON.stringify(req.body.lunch);
    const snack = JSON.stringify(req.body.snack);
    const dinner = JSON.stringify(req.body.dinner);
    
    const sql = "INSERT INTO nutrition (date, breakfast, lunch, snack, dinner, water, other_drinks, comments) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
    db.run(sql, [date, breakfast, lunch, snack, dinner, water, other_drinks, comments], function(err) {
        if (err) {
            return res.status(500).send(err.message);
        }
        res.redirect('/nutrition');
    });
});

// Ruta para editar un registro de nutrición
router.get('/edit/:id', (req, res) => {
    const sql = "SELECT * FROM nutrition WHERE id = ?";
    db.get(sql, [req.params.id], (err, row) => {
        if (err) {
            return res.status(500).send(err.message);
        }
        if (!row) {
            return res.status(404).send('Registro de nutrición no encontrado');
        }
        res.render('nutrition/edit', { nutrition: row });
    });
});

module.exports = router;