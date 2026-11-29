import db from "../db_config/dbConnect.js";

class Item {
  static async listarPorPlano(planoId) {
    const sql = "SELECT id, descricao, feito FROM itens WHERE planoId = ?";
    const [itens] = await db.execute(sql, [planoId]);
    return itens;
  }

  static async buscar(id, planoId) {
    const sql = "SELECT * FROM itens WHERE id = ? AND planoId = ?";
    const [itens] = await db.execute(sql, [id, planoId]);
    return itens[0];
  }

  static async cadastrar(planoId, descricao, feito) {
    const sql = "INSERT INTO itens (planoId, descricao, feito) VALUES (?, ?, ?)";
    await db.execute(sql, [planoId, descricao, feito]);
  }

  // feito: 0 = nao, 1 = sim
  static async marcar(id, feito) {
    await db.execute("UPDATE itens SET feito = ? WHERE id = ?", [feito, id]);
  }

  static async excluirPorPlano(planoId) {
    await db.execute("DELETE FROM itens WHERE planoId = ?", [planoId]);
  }
}

export default Item;
