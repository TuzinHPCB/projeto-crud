const express = require('express');
const router = express.Router();
const categoriaController = require('../controllers/categoriaController');

// Rotas para Categoria (Entidade Principal)
router.get('/', categoriaController.index);           // Página inicial (lista categorias)
router.get('/novo', categoriaController.create);      // Formulário de nova categoria
router.post('/salvar', categoriaController.store);    // Ação de salvar
router.get('/deletar/:id', categoriaController.delete); // Ação de deletar

module.exports = router;