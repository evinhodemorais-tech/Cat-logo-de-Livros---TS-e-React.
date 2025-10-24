import { useEffect, useState } from "react";
import axios from "axios";
import type { Book } from "./types/book";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import "./index.css";

const API_URL = "https://crudcrud.com/api/a3de33663e914f29bb7a49151cf0794b/livros"; 

function App() {
  const [books, setBooks] = useState<Book[]>([]);

  const fetchBooks = async () => {
    try {
      const response = await axios.get<Book[]>(API_URL);
      setBooks(response.data);
    } catch (error) {
      console.error("Erro ao buscar livros:", error);
    }
  };

  const addBook = async (book: Book) => {
    try {
      const response = await axios.post<Book>(API_URL, book);
      setBooks((prev) => [...prev, response.data]);
    } catch (error) {
      console.error("Erro ao adicionar livro:", error);
    }
  };

  const deleteBook = async (id: string) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setBooks((prev) => prev.filter((book) => book._id !== id));
    } catch (error) {
      console.error("Erro ao remover livro:", error);
    }
  };

  const toggleStatus = async (id: string, newStatus: "Lido" | "Não lido") => {
    try {
      const bookToUpdate = books.find((b) => b._id === id);
      if (!bookToUpdate) return;

      const updatedBook = { ...bookToUpdate, status: newStatus };
      await axios.put(`${API_URL}/${id}`, updatedBook);
      fetchBooks();
    } catch (error) {
      console.error("Erro ao atualizar status:", error);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div style={{ maxWidth: "500px", margin: "0 auto", padding: "20px" }}>
      <h1>Catálogo de Livros</h1>
      <BookForm onAddBook={addBook} />
      <BookList books={books} onDelete={deleteBook} onToggleStatus={toggleStatus} />
    </div>
  );
}

export default App;
