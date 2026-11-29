import Usuario from "../models/Usuario.js";

class UsuariosController {
  // POST /login   body: { email, senha }
  static async login(req, res) {
    const email = req.body.email;
    const senha = req.body.senha;

    if (!email || !senha) {
      return res.status(400).json({ message: "Preencha o email e a senha." });
    }

    try {
      const usuario = await Usuario.login(email.trim().toLowerCase(), senha);
      if (!usuario) {
        return res.status(401).json({ message: "Email ou senha inválidos." });
      }

      res.status(200).json(usuario);
    } catch (erro) {
      res.status(500).json({ message: "Erro ao fazer login." });
    }
  }

  // GET /doutores/1/pacientes
  static async listarPacientes(req, res) {
    try {
      const pacientes = await Usuario.listarPacientes(req.params.id);
      res.status(200).json(pacientes);
    } catch (erro) {
      res.status(500).json({ message: "Erro ao listar pacientes." });
    }
  }

  // GET /pacientes/4/doutores
  static async listarDoutores(req, res) {
    try {
      const doutores = await Usuario.listarDoutores(req.params.id);
      res.status(200).json(doutores);
    } catch (erro) {
      res.status(500).json({ message: "Erro ao listar doutores." });
    }
  }
}

export default UsuariosController;
