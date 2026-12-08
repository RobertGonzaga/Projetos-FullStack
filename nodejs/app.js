const express = require("express");

const app = express();
app.use(express.json());
app.use(testeRequisicao);

const movies = ["Inception", "Tenet", "Pacific Rim"];

//Middleware global
function testeRequisicao(req, res, next) {
  console.log("Requisicao recebida");
  next();
}

//Middleware verificacao
const validateId = function (req, res, next) {
  const { index } = req.params;
  if (!movies[index]) {
    return res.status(400).json({ erro: "ID inválido" });
  }
  next();
};

const validateName = function (req, res, next) {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ message: "Nome inválido" });
  }
  next();
};

//Listar todos os filmes
app.get("/movies", (req, res) => {
  return res.json(movies);
});

//Listar 1 filme
app.get("/movies/:index", validateId, (req, res) => {
  const { index } = req.params;
  return res.json(movies[index]);
});

//Adicionar um filme
app.post("/movies", validateName, (req, res) => {
  const { name } = req.body;
  movies.push(name);
  return res.json(movies);
});

//Modificar 1 filme
app.put("/movies/:index", validateId, (req, res) => {
  const { index } = req.params;
  const { name } = req.body;
  movies[index] = name;
  return res.json(movies);
});

//Deletar 1 filme
app.delete("/movies/:index", validateId, (req, res) => {
  const { index } = req.params;
  movies.splice(index, 1);
  return res.json({ message: "filme removido com sucesso" });
});

app.listen(3000, () => {
  console.log("Ouvindo na porta 3000");
});
