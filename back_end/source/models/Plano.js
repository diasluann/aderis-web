import db from "../db_config/dbConnect.js";
import Item from "./Item.js";

class Plano {
  static async temVinculo(doutorId, pacienteId) {
    const sql = "SELECT * FROM vinculos WHERE doutorId = ? AND pacienteId = ?";
    const [vinculos] = await db.execute(sql, [doutorId, pacienteId]);
    return vinculos.length > 0;
  }

  // so os planos que ESSE doutor fez para ESSE paciente, cada um com seus itens
  static async listar(doutorId, pacienteId) {
    const sql = "SELECT * FROM planos WHERE doutorId = ? AND pacienteId = ?";
    const [planos] = await db.execute(sql, [doutorId, pacienteId]);

    for (const plano of planos) {
      plano.itens = await Item.listarPorPlano(plano.id);
    }
    return planos;
  }

  static async buscarPorId(id) {
    const [planos] = await db.execute("SELECT * FROM planos WHERE id = ?", [id]);
    const plano = planos[0];
    if (plano) {
      plano.itens = await Item.listarPorPlano(plano.id);
    }
    return plano;
  }

  // plano.itens e uma lista de textos: ["Refeicao 1", "Refeicao 2"]
  static async cadastrar(plano) {
    const sql = "INSERT INTO planos (doutorId, pacienteId, titulo) VALUES (?, ?, ?)";
    const [resultado] = await db.execute(sql, [plano.doutorId, plano.pacienteId, plano.titulo]);
    const planoId = resultado.insertId;

    for (const descricao of plano.itens) {
      await Item.cadastrar(planoId, descricao, 0);
    }
    return Plano.buscarPorId(planoId);
  }

  static async atualizar(id, plano) {
    await db.execute("UPDATE planos SET titulo = ? WHERE id = ?", [plano.titulo, id]);

    // apaga os itens antigos e grava os novos,
    // mas o item que continuou com o mesmo texto mantem o "feito"
    const itensAntigos = await Item.listarPorPlano(id);
    await Item.excluirPorPlano(id);

    for (const descricao of plano.itens) {
      let feito = 0;
      for (const antigo of itensAntigos) {
        if (antigo.descricao == descricao) {
          feito = antigo.feito;
        }
      }
      await Item.cadastrar(id, descricao, feito);
    }
    return Plano.buscarPorId(id);
  }

  static async excluir(id) {
    // primeiro os itens, depois o plano
    await Item.excluirPorPlano(id);
    await db.execute("DELETE FROM planos WHERE id = ?", [id]);
  }
}

export default Plano;
