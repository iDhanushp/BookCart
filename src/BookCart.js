import React, { useState } from "react";

function BookCart() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");
  const [books, setBooks] = useState([]);

  const styles = {
    container: {
      maxWidth: 720,
      margin: "40px auto",
      padding: 20,
      fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
      border: "1px solid #e5e7eb",
      borderRadius: 12,
      background: "#fff",
    },
    title: { margin: "0 0 16px" },
    input: {
      width: "100%",
      maxWidth: 420,
      padding: "10px 12px",
      borderRadius: 10,
      border: "1px solid #d1d5db",
      outline: "none",
    },
    button: {
      padding: "10px 14px",
      borderRadius: 10,
      border: "1px solid #111827",
      background: "#111827",
      color: "#fff",
      cursor: "pointer",
    },
    table: {
      width: "100%",
      marginTop: 10,
      borderCollapse: "collapse",
    },
    th: { background: "#f3f4f6", textAlign: "left", padding: 10 },
    td: { padding: 10 },
  };

  const addBook = (e) => {
    e.preventDefault();

    const newBook = {
      title: title,
      author: author,
      price: price
    };

    setBooks([...books, newBook]);

    setTitle("");
    setAuthor("");
    setPrice("");
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Book Cart</h1>

      <form onSubmit={addBook}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
        />
        <br /><br />

        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          style={styles.input}
        />
        <br /><br />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={styles.input}
        />
        <br /><br />

        <button type="submit" style={styles.button}>Add Book</button>
      </form>

      <h2>Added Books</h2>

      <table border="1" style={styles.table}>
        <tr>
          <th style={styles.th}>Title</th>
          <th style={styles.th}>Author</th>
          <th style={styles.th}>Price</th>
        </tr>

        {books.map((book, index) => (
          <tr key={index}>
            <td style={styles.td}>{book.title}</td>
            <td style={styles.td}>{book.author}</td>
            <td style={styles.td}>{book.price}</td>
          </tr>
        ))}
      </table>
    </div>
  );
}

export default BookCart;


