const express = require("express");

const app = express();

app.get("/teste", (req, res) => {
  return res.json({ curso: "NodeJs" });
});

app.listen(3000, () => {
  console.log("Ouvindo na porta 3000");
});
