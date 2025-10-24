import React from "react";
import type { Book } from "../types/book";


interface BookItemProps {
    book: Book;
    onDelete: (id: string) => void;
    onToggleStatus?: (id: string, status: "Lido" | "Não lido") => void;
}

const BookItem: React.FC<BookItemProps> = ({ book, onDelete, onToggleStatus }) => {
    return (
        <div
            style={{
                border: "1px solid #ccc",
                padding: "12px",
                borderRadius: "8px",
                marginBottom: "10px",
                background: "#fafafa",
            }}
        >
            <h3>{book.title}</h3>
            <p>Autor: {book.author}</p>
            <p>Status: {book.status}</p>

            <button onClick={() => book._id && onDelete(book._id)}>Remover</button>

            {onToggleStatus && book._id && (
                <button
                    onClick={() =>
                        onToggleStatus(
                            book._id!,
                            book.status === "Lido" ? "Não lido" : "Lido"
                        )
                    }
                    style={{ marginLeft: "8px" }}
                >
                    Alternar Status
                </button>
            )}
        </div>
    );
};

export default BookItem; 