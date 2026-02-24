const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'crud_node'
});

const Categoria = {
    listar: async () => {
        const [rows] = await pool.query('SELECT * FROM categorias');
        return rows;
    },
    salvar: async (nome) => {
        return await pool.query('INSERT INTO categorias (nome) VALUES (?)', [nome]);
    },
    excluir: async (id) => {
        return await pool.query('DELETE FROM categorias WHERE id = ?', [id]);
    }
};

module.exports = Categoria;