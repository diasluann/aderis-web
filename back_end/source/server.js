import "dotenv/config";
import app from "./app.js";

const porta = process.env.PORT || 3000;
app.listen(porta, function () {
  console.log("Servidor em http://localhost:" + porta);
});
