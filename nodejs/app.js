const express = require("express");

const app = express();
app.use(express.json());

const movies = ["Inception", "Tenet", "Pacific Rim"];

//Listar todos os filmes
app.get("/movies", (req, res) => {
  return res.json(movies);
});

//Listar 1 filme
app.get("/movies/:index", (req, res) => {
  const { index } = req.params;
  return res.json(movies[index]);
});

//Adicionar um filme
app.post("/movies", (req, res) => {
  const { name } = req.body;
  movies.push(name);
  return res.json(movies);
});

//Modificar 1 filme
app.put("/movies/:index", (req, res) => {
  const { index } = req.params;
  const { name } = req.body;
  if (index < movies.length) {
    movies[index] = name;
    return res.json(movies);
  } else {
    return res.json({ erro: "filme inexistente" });
  }
});

//Deletar 1 filme
app.delete("/movies/:index", (req, res) => {
  const { index } = req.params;
  movies.splice(index, 1);
  return res.json({ message: "filme removido com sucesso" });
});

app.listen(3000, () => {
  console.log("Ouvindo na porta 3000");
});
