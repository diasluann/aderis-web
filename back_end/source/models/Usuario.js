import db from "../db_config/dbConnect.js";

class Usuario {
  static async login(email, senha) {
    const sql = "SELECT id, nome, email, tipo, especialidade FROM usuarios WHERE email = ? AND senha = ?";
    const [usuarios] = await db.execute(sql, [email, senha]);
    return usuarios[0];
  }

  static async buscarPorId(id) {
    const sql = "SELECT id, nome, especialidade FROM usuarios WHERE id = ?";
    const [usuarios] = await db.execute(sql, [id]);
    return usuarios[0];
  }

  static async listarPacientes(doutorId) {
    const [vinculos] = await db.execute("SELECT pacienteId FROM vinculos WHERE doutorId = ?", [doutorId]);

    const pacientes = [];
    for (const vinculo of vinculos) {
      const paciente = await Usuario.buscarPorId(vinculo.pacienteId);
      pacientes.push(paciente);
    }
    return pacientes;
  }

  static async listarDoutores(pacienteId) {
    const [vinculos] = await db.execute("SELECT doutorId FROM vinculos WHERE pacienteId = ?", [pacienteId]);

    const doutores = [];
    for (const vinculo of vinculos) {
      const doutor = await Usuario.buscarPorId(vinculo.doutorId);
      doutores.push(doutor);
    }
    return doutores;
  }
}

export default Usuario;
