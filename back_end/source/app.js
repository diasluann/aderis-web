import express from "express";
import cors from "cors";
import usuariosRoutes from "./routes/usuariosRoutes.js";
import planosRoutes from "./routes/planosRoutes.js";

const app = express();
// libera o front-end (Live Server, XAMPP ou abrindo o arquivo direto)
app.use(cors());
app.use(express.json());
app.use(usuariosRoutes);
app.use(planosRoutes);

export default app;
