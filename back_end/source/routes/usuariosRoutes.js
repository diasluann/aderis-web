import { Router } from "express";
import UsuariosController from "../controllers/usuariosController.js";

const routes = Router();

routes.post("/login", UsuariosController.login);
routes.get("/doutores/:id/pacientes", UsuariosController.listarPacientes);
routes.get("/pacientes/:id/doutores", UsuariosController.listarDoutores);

export default routes;
