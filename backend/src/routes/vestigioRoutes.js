const express = require('express');
const router = express.Router();
const vestigioController = require('../controllers/vestigioController');

router.post('/', vestigioController.criarVestigio);
router.get('/', vestigioController.listarVestigios);
router.get('/:id', vestigioController.buscarUmVestigio);
router.delete('/:id', vestigioController.deletarVestigio);
router.put('/:id', vestigioController.atualizarVestigio);

module.exports = router;