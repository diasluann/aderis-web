import Plano from "../models/Plano.js";
import Item from "../models/Item.js";

// Validação compartilhada pelo cadastro e pela atualização.
// O plano precisa de título e de pelo menos um item.
function dadosValidos(plano) {
  if (!plano) {
    return false;
  }

  if (typeof plano.titulo !== "string" || plano.titulo.trim() === "") {
    return false;
  }

  if (!Array.isArray(plano.itens) || plano.itens.length == 0) {
    return false;
  }

  return true;
}

// REGRA DO VINCULO:
// - para ver os planos, o doutor e o paciente precisam ter vinculo
// - a lista sempre filtra pelo doutor, entao o Doutor 1 nunca ve o plano do Doutor 2
// - para abrir, editar ou excluir um plano, o doutorId tem que ser o de quem criou
// - so o paciente dono do plano pode marcar um item como feito
class PlanosController {
  // GET /planos?doutorId=1&pacienteId=4
  static async listar(req, res) {
    const doutorId = req.query.doutorId;
    const pacienteId = req.query.pacienteId;

    if (!doutorId || !pacienteId) {
      return res.status(400).json({ message: "Informe o doutorId e o pacienteId." });
    }

    try {
      const vinculo = await Plano.temVinculo(doutorId, pacienteId);
      if (!vinculo) {
        return res.status(403).json({ message: "Acesso negado: sem vínculo." });
      }

      const planos = await Plano.listar(doutorId, pacienteId);
      res.status(200).json(planos);
    } catch (erro) {
      res.status(500).json({ message: "Erro ao listar planos." });
    }
  }

  // GET /planos/5?doutorId=1
  static async buscar(req, res) {
    try {
      const plano = await Plano.buscarPorId(req.params.id);
      if (!plano) {
        return res.status(404).json({ message: "Plano não encontrado." });
      }

      if (plano.doutorId != req.query.doutorId) {
        return res.status(403).json({ message: "Acesso negado: o plano é de outro doutor." });
      }

      res.status(200).json(plano);
    } catch (erro) {
      res.status(500).json({ message: "Erro ao buscar plano." });
    }
  }

  // POST /planos   body: { doutorId, pacienteId, titulo, itens: ["Refeição 1", "Refeição 2"] }
  static async cadastrar(req, res) {
    if (!dadosValidos(req.body)) {
      return res.status(400).json({ message: "Preencha o título e pelo menos um item." });
    }

    try {
      const vinculo = await Plano.temVinculo(req.body.doutorId, req.body.pacienteId);
      if (!vinculo) {
        return res.status(403).json({ message: "Acesso negado: sem vínculo." });
      }

      const plano = await Plano.cadastrar(req.body);
      res.status(201).json(plano);
    } catch (erro) {
      res.status(500).json({ message: "Erro ao cadastrar plano." });
    }
  }

  // PUT /planos/5   body: { doutorId, titulo, itens: [...] }
  static async atualizar(req, res) {
    if (!dadosValidos(req.body)) {
      return res.status(400).json({ message: "Preencha o título e pelo menos um item." });
    }

    try {
      const plano = await Plano.buscarPorId(req.params.id);
      if (!plano) {
        return res.status(404).json({ message: "Plano não encontrado." });
      }

      if (plano.doutorId != req.body.doutorId) {
        return res.status(403).json({ message: "Acesso negado: o plano é de outro doutor." });
      }

      const planoAtualizado = await Plano.atualizar(req.params.id, req.body);
      res.status(200).json(planoAtualizado);
    } catch (erro) {
      res.status(500).json({ message: "Erro ao atualizar plano." });
    }
  }

  // DELETE /planos/5?doutorId=1
  static async excluir(req, res) {
    try {
      const plano = await Plano.buscarPorId(req.params.id);
      if (!plano) {
        return res.status(404).json({ message: "Plano não encontrado." });
      }

      if (plano.doutorId != req.query.doutorId) {
        return res.status(403).json({ message: "Acesso negado: o plano é de outro doutor." });
      }

      await Plano.excluir(req.params.id);
      res.status(200).json({ message: "Plano excluído." });
    } catch (erro) {
      res.status(500).json({ message: "Erro ao excluir plano." });
    }
  }

  // PUT /planos/5/itens/12   body: { pacienteId, feito }   (feito: 0 ou 1)
  static async marcarItem(req, res) {
    const feito = req.body.feito;
    if (feito !== 0 && feito !== 1) {
      return res.status(400).json({ message: "O valor de feito tem que ser 0 ou 1." });
    }

    try {
      const plano = await Plano.buscarPorId(req.params.id);
      if (!plano) {
        return res.status(404).json({ message: "Plano não encontrado." });
      }

      if (plano.pacienteId != req.body.pacienteId) {
        return res.status(403).json({ message: "Acesso negado: o plano é de outro paciente." });
      }

      const item = await Item.buscar(req.params.itemId, plano.id);
      if (!item) {
        return res.status(404).json({ message: "Item não encontrado." });
      }

      await Item.marcar(item.id, feito);
      const planoAtualizado = await Plano.buscarPorId(plano.id);
      res.status(200).json(planoAtualizado);
    } catch (erro) {
      res.status(500).json({ message: "Erro ao marcar item." });
    }
  }
}

export default PlanosController;
