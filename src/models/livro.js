import mongoose from "mongoose";

const livroSchema = new mongoose.Schema(
  {
    id: { type: mongoose.Schema.Types.ObjectId },
    titulo: { type: String, required: true },
    ano: { type: Number, required: true },
    editora: { type: String, required: true },
    isbn: { type: String, required: true },
    paginas: { type: Number, required: true },
  },
  { versionKey: false },
);

const Livro = mongoose.model("livros", livroSchema);

export default Livro;
