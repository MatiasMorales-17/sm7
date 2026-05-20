const express = require('express');
const path = require('path');
const session = require('express-session');

const app = express();
const puerto = 3000;

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(session({
  secret: 'clave_segura',
  resave: false,
  saveUninitialized: true
}));

function asegurarAcceso(req, res, next) {
  if (req.session.usuarioActivo) {
    next();
  } else {
    res.redirect('/');
  }
}

const usuariosRouter = require('./routes/usuario');
app.use('/usuarios', asegurarAcceso, usuariosRouter);

const authRoutes = require('./routes/auth');
app.use('/', authRoutes);

app.listen(puerto, () => {
  console.log(`Servidor activo en http://localhost:${puerto}`);
});
