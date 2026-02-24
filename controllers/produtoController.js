const db = require('../config/db');

module.exports = {
    // Listar Produtos (com o nome da categoria)
    index: (req, res) => {
        const sql = `SELECT p.*, c.nome as categoria_nome 
                     FROM produtos p 
                     LEFT JOIN categorias c ON p.categoria_id = c.id`;
        db.query(sql, (err, resultados) => {
            if (err) {
                req.flash('erro', 'Erro ao buscar produtos');
                return res.render('produtos/index', { produtos: [] });
            }
            res.render('produtos/index', { produtos: resultados });
        });
    },

    // Exibir formulário de criação (precisa das categorias para o <select>)
    create: (req, res) => {
        db.query('SELECT * FROM categorias', (err, categorias) => {
            res.render('produtos/create', { categorias });
        });
    },

    // Salvar no banco
    store: (req, res) => {
        const { nome, preco, categoria_id } = req.body;
        const sql = 'INSERT INTO produtos (nome, preco, categoria_id) VALUES (?, ?, ?)';
        
        db.query(sql, [nome, preco, categoria_id], (err) => {
            if (err) {
                req.flash('erro', 'Erro ao cadastrar produto: ' + err.message);
                return res.redirect('/produtos/novo');
            }
            req.flash('sucesso', 'Produto cadastrado com sucesso!');
            res.redirect('/produtos');
        });
    },

    // Deletar
    delete: (req, res) => {
        const { id } = req.params;
        db.query('DELETE FROM produtos WHERE id = ?', [id], (err) => {
            if (err) {
                req.flash('erro', 'Erro ao excluir produto.');
            } else {
                req.flash('sucesso', 'Produto removido.');
            }
            res.redirect('/produtos');
        });
    }
};