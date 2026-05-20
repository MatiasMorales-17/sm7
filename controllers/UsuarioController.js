// Define una clase controladora con métodos que responden a cada acción del CRUD.

// Interactúa con el modelo y renderiza vistas.

const UsuarioRepositorio = require('../models/UsuarioModel');

class GestionUsuariosController {
  listar(req, res) {
    UsuarioRepositorio.obtenerTodos((err, resultados) => {
      if (err) throw err;
      res.render('usuarios/index', { usuarios: resultados });
    });
  }

  crearFormulario(req, res) {
    UsuarioRepositorio.obtenerRoles((err, roles) => {
      if (err) throw err;
      res.render('usuarios/crear', { roles });
    });
  }

  guardarUsuario(req, res) {
    const datos = req.body;
    UsuarioRepositorio.insertar(datos, (err) => {
      if (err) throw err;
      res.redirect('/usuarios');
    });
  }

  editarFormulario(req, res) {
    const rut = req.params.rut;
    UsuarioRepositorio.obtenerPorRut(rut, (err, resultados) => {
      if (err) throw err;
      const usuario = resultados[0];
      UsuarioRepositorio.obtenerRoles((err2, roles) => {
        if (err2) throw err2;
        res.render('usuarios/editar', { usuario, roles });
      });
    });
  }

  actualizarUsuario(req, res) {
    const rut = req.params.rut;
    const datos = req.body;
    UsuarioRepositorio.actualizar(rut, datos, (err) => {
      if (err) throw err;
      res.redirect('/usuarios');
    });
  }

  eliminarUsuario(req, res) {
    const rut = req.params.rut;
    UsuarioRepositorio.eliminar(rut, (err) => {
      if (err) throw err;
      res.redirect('/usuarios');
    });
  }
}

module.exports = new GestionUsuariosController();
