const express = require('express');
const app = express();
const path = require('path');
const session = require('express-session');
const flash = require('connect-flash');

// Configurações
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true })); // Para ler dados do formulário

// Sessão e Mensagens Flash (Feedback visual)
app.use(session({
    secret: 'chave_secreta_projeto',
    resave: false,
    saveUninitialized: true
}));
app.use(flash());

// Middleware Global para disponibilizar mensagens nas Views
app.use((req, res, next) => {
    res.locals.sucesso = req.flash('sucesso');
    res.locals.erro = req.flash('erro');
    next();
});

// Rotas
const indexRoutes = require('./routes/indexRoutes');
const produtoRoutes = require('./routes/produtoRoutes');

app.use('/', indexRoutes); // Rota para categorias (Entidade Principal)
app.use('/produtos', produtoRoutes); // Rota para produtos (Entidade Secundária)

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});