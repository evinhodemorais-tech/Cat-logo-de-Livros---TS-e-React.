import React, { useState } from "react";
import type { FormEvent } from "react";
import type { Book } from "../types/book";


interface BookFormProps {
    onAddBook: (book: Book) => void;
}

const BookForm: React.FC<BookFormProps> = ({ onAddBook }) => {
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [status, setStatus] = useState<"Lido" | "Não lido">("Não lido");

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!title.trim() || !author.trim()) return;

        const newBook: Book = { title, author, status };
        onAddBook(newBook);
        setTitle("");
        setAuthor("");
        setStatus("Não lido");
    };

    return (
        <form
            onSubmit={handleSubmit}
            style={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                marginBottom: "20px",
            }}
        >
            <input
                type="text"
                placeholder="Título"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <input
                type="text"
                placeholder="Autor"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
            />

            <select value={status} onChange={(e) => setStatus(e.target.value as "Lido" | "Não lido")}>
                <option value="Não lido">Não lido</option>
                <option value="Lido">Lido</option>
            </select>

            <button type="submit">Adicionar Livro</button>
        </form>
    );
};

export default BookForm;
