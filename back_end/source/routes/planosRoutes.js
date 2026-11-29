import { Router } from "express";
import PlanosController from "../controllers/planosController.js";

const routes = Router();

routes.get("/planos", PlanosController.listar);
routes.get("/planos/:id", PlanosController.buscar);
routes.post("/planos", PlanosController.cadastrar);
routes.put("/planos/:id", PlanosController.atualizar);
routes.delete("/planos/:id", PlanosController.excluir);
routes.put("/planos/:id/itens/:itemId", PlanosController.marcarItem);

export default routes;
