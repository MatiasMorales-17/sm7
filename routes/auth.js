
const express = require('express');
const router = express.Router();
const AccesoController = require('../controllers/AuthController');

router.get('/', AccesoController.mostrarLogin);
router.post('/login', AccesoController.autenticar);
router.get('/logout', AccesoController.cerrarSesion);

module.exports = router;
