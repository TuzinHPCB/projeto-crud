const express = require('express');
const router = express.Router();
const produtoController = require('../controllers/produtoController');

router.get('/', produtoController.index);
router.get('/novo', produtoController.create);
router.post('/salvar', produtoController.store);
router.get('/deletar/:id', produtoController.delete);

module.exports = router;