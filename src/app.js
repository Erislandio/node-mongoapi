import express from "express";
import Livro from "./models/livro.js";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send({
    message: "Hello World!",
    status: "ok",
  });
});

app.get("/livros", async (req, res) => {
  const livros = await Livro.find();

  res.status(200).send(livros);
});

app.get("/livros/:id", async (req, res) => {
  const id = req.params.id;
  const livro = await Livro.findById(id);

  res.status(200).send(livro);
});

app.delete("/livros/:id", async (req, res) => {
  const id = req.params.id;
  await Livro.findByIdAndDelete(id);

  res.status(201).send();
});

app.post("/livros", (req, res) => {
  const livro = req.body;

  if (!livro.titulo) {
    return res.status(400).send({ message: "Título é obrigatório" });
  }

  if (!livro.autor) {
    return res.status(400).send({ message: "Autor é obrigatório" });
  }

  if (!livro.editora) {
    return res.status(400).send({ message: "Editora é obrigatória" });
  }

  if (!livro.ano) {
    return res.status(400).send({ message: "Ano é obrigatório" });
  }

  if (!livro.isbn) {
    return res.status(400).send({ message: "ISBN é obrigatório" });
  }

  if (!livro.paginas) {
    return res.status(400).send({ message: "Páginas é obrigatório" });
  }

  Livro.create({
    titulo: livro.titulo,
    autor: livro.autor,
    editora: livro.editora,
    ano: livro.ano,
    isbn: livro.isbn,
    paginas: livro.paginas,
  });

  res.status(201).send(livro);
});

export default app;
