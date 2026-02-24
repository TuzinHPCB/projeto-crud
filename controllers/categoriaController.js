const db = require('../config/db');

module.exports = {
    // Listar todas as categorias
    index: (req, res) => {
        const sql = 'SELECT * FROM categorias';
        db.query(sql, (err, resultados) => {
            if (err) {
                req.flash('erro', 'Erro ao buscar categorias');
                return res.render('categorias/index', { categorias: [] });
            }
            res.render('categorias/index', { categorias: resultados });
        });
    },

    // Exibir formulário de cadastro
    create: (req, res) => {
        res.render('categorias/create');
    },

    // Salvar categoria no banco
    store: (req, res) => {
        const { nome, descricao } = req.body;
        
        // Validação simples
        if (!nome) {
            req.flash('erro', 'O nome da categoria é obrigatório!');
            return res.redirect('/novo');
        }

        const sql = 'INSERT INTO categorias (nome, descricao) VALUES (?, ?)';
        db.query(sql, [nome, descricao], (err) => {
            if (err) {
                req.flash('erro', 'Erro ao criar categoria: ' + err.message);
                return res.redirect('/novo');
            }
            req.flash('sucesso', 'Categoria criada com sucesso!');
            res.redirect('/');
        });
    },

    // Deletar categoria
    delete: (req, res) => {
        const { id } = req.params;
        // O "ON DELETE CASCADE" no banco garantirá que os produtos sumam também
        db.query('DELETE FROM categorias WHERE id = ?', [id], (err) => {
            if (err) {
                req.flash('erro', 'Erro ao excluir categoria. Ela pode ter produtos vinculados?');
            } else {
                req.flash('sucesso', 'Categoria excluída com sucesso!');
            }
            res.redirect('/');
        });
    }
};