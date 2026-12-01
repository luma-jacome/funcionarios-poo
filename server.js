import express from "express";


import { funcionariosRouter } from "./src/routers/funcionarios.js"; 
import { cargosRouter } from "./src/routers/cargos.js"; 
import { usuariosRouter } from "./src/routers/usuarios.js"; 

const app = express();
app.use(express.json());

app.use(usuariosRouter);
app.use(funcionariosRouter);
app.use(cargosRouter);

app.listen(2222, () => {
  console.log("Servidor rodando na porta 2222");
});